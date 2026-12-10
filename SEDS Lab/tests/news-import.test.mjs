import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import {build,watch} from '../scripts/update-news.mjs';

const article=(title='测试新闻',date='2026-12-10',body='正文 **加粗**。')=>`---\ntitle: "${title}"\ndate: "${date}"\nsummary: "摘要"\ncover: "cover.png"\n---\n\n${body}\n`;
function fixture(t) {
  const repo=fs.mkdtempSync(path.join(os.tmpdir(),'seds-news-'));
  const root=path.join(repo,'site');
  const dir=path.join(root,'content/news/story');
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'cover.png'),'test asset');
  fs.writeFileSync(path.join(dir,'zh.md'),article());
  t.after(()=>fs.rmSync(repo,{recursive:true,force:true}));
  return {root,dir,output:path.join(root,'data/news.js')};
}
function records(output) { const c={window:{}};vm.runInNewContext(fs.readFileSync(output,'utf8'),c);return c.window.SEDS_DATA.news; }
async function until(check) {const end=Date.now()+6000;while(Date.now()<end){if(check())return;await new Promise(r=>setTimeout(r,30));}throw Error('Timed out waiting for watcher');}

test('discovers bilingual articles, rewrites assets and preserves fallback', t=>{
  const {root,dir,output}=fixture(t);
  const body='## 标题\n\n![图](cover.png "图注")\n\n[来源](https://example.com)\n\n| 指标 | 数量 |\n| --- | --- |\n| 漏洞 | 67 |\n\n<script>alert(1)</script>';
  fs.writeFileSync(path.join(dir,'zh.md'),article('中文','2026-12-10',body));
  build(root);
  let [item]=records(output);
  assert.equal(item.title.en,'中文');
  assert.equal(item.cover,'content/news/story/cover.png');
  assert.match(item.body.zh,/<figure class="news-figure">/);
  assert.match(item.body.zh,/<figcaption>图注<\/figcaption>/);
  assert.match(item.body.zh,/<table>/);
  assert(!item.body.zh.includes('<script>'));
  fs.writeFileSync(path.join(dir,'en.md'),article('English'));
  const newer=path.join(root,'content/news/newer');fs.mkdirSync(newer);
  fs.writeFileSync(path.join(newer,'zh.md'),article('Newer','2026-12-11').replace('cover.png','../story/cover.png'));
  const template=path.join(root,'content/news/_template');fs.mkdirSync(template);fs.writeFileSync(path.join(template,'zh.md'),'ignored');
  assert.equal(build(root),2);
  const items=records(output);
  assert.equal(items[0].slug,'newer');assert.equal(items[1].title.en,'English');
  const before=fs.statSync(output).mtimeMs;build(root);assert.equal(fs.statSync(output).mtimeMs,before);
});

test('invalid edits retain published data, including date/asset/URL errors',t=>{
  const {root,dir,output}=fixture(t);build(root);const valid=fs.readFileSync(output,'utf8');
  for(const invalid of ['---\ntitle: unfinished',article('Bad','2026-02-30'),article().replace('cover.png','missing.png'),article('Bad','2026-12-10','[unsafe](javascript:alert)')]){
    fs.writeFileSync(path.join(dir,'zh.md'),invalid);assert.throws(()=>build(root));assert.equal(fs.readFileSync(output,'utf8'),valid);
  }
  fs.writeFileSync(path.join(dir,'zh.md'),article());fs.writeFileSync(path.join(dir,'en.md'),article('English','2026-12-09'));assert.throws(()=>build(root),/dates must match/);
});

test('watcher handles save, error recovery, new article and deletion',async t=>{
  const {root,dir,output}=fixture(t);const controller=new AbortController();const running=watch(root,40,controller.signal);
  try {
    await until(()=>fs.existsSync(output));
    fs.writeFileSync(path.join(dir,'zh.md'),article('Updated'));await until(()=>records(output)[0].title.zh==='Updated');
    const previous=fs.readFileSync(output,'utf8');fs.writeFileSync(path.join(dir,'zh.md'),'partial save');
    await new Promise(r=>setTimeout(r,180));assert.equal(fs.readFileSync(output,'utf8'),previous);
    fs.writeFileSync(path.join(dir,'zh.md'),article('Recovered'));await until(()=>records(output)[0].title.zh==='Recovered');
    const extra=path.join(root,'content/news/extra');fs.mkdirSync(extra);
    fs.writeFileSync(path.join(extra,'zh.md'),article('Extra').replace('cover.png','../story/cover.png'));await until(()=>records(output).length===2);
    fs.unlinkSync(path.join(extra,'zh.md'));await until(()=>records(output).length===1);
    fs.unlinkSync(path.join(dir,'zh.md'));await until(()=>records(output).length===0);
  } finally {controller.abort();await running;}
});
