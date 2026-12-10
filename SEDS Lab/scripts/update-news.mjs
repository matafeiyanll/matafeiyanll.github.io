import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {Marked} from './vendor/marked.mjs';

export const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inside = (root, file) => { const rel = path.relative(root,file); return rel !== '..' && !rel.startsWith('..'+path.sep) && !path.isAbsolute(rel); };

// Deliberately flat front matter: one text value per line, no YAML dependency.
export function readArticle(file) {
  const source = fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source);
  if (!match) throw Error(`${file}: expected front matter between --- lines`);
  const meta = {};
  const allowed = new Set(['title','date','summary','cover','coverAlt','badge']);
  for (const line of match[1].split('\n')) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const field = /^([A-Za-z]+):\s*(.*?)\s*$/.exec(line);
    if (!field || !allowed.has(field[1])) throw Error(`${file}: unknown or invalid field: ${line}`);
    const [,key,raw] = field;
    if (Object.hasOwn(meta,key)) throw Error(`${file}: duplicate field ${key}`);
    let value = raw;
    if (raw.startsWith('"')) value = JSON.parse(raw);
    else if (raw.startsWith("'")) {
      if (!raw.endsWith("'")) throw Error(`${file}: unclosed quote for ${key}`);
      value = raw.slice(1,-1).replaceAll("''", "'");
    }
    if (typeof value !== 'string') throw Error(`${file}: ${key} must be text`);
    meta[key] = value;
  }
  for (const key of ['title','date','summary']) if (!meta[key]?.trim()) throw Error(`${file}: missing ${key}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date) || !Number.isFinite(Date.parse(meta.date)) || new Date(meta.date).toISOString().slice(0,10)!==meta.date) throw Error(`${file}: invalid date ${meta.date}`);
  if (!match[2].trim()) throw Error(`${file}: article body is empty`);
  return {meta, markdown:match[2]};
}

export function resourceUrl(value, file, root, image=false) {
  if (!value || /[\x00-\x1f\\]/.test(value)) throw Error(`${file}: invalid URL ${value}`);
  if (/^https?:\/\//i.test(value)) { new URL(value); return value; }
  if (!image && (/^#[^\s]*$/.test(value) || /^mailto:[^\s]+$/i.test(value))) return value;
  if (/^[a-z][a-z\d+.-]*:/i.test(value) || value.startsWith('/')) throw Error(`${file}: unsupported URL ${value}`);
  const parts = /^([^?#]+)([?#].*)?$/.exec(value);
  if (!parts) throw Error(`${file}: invalid resource ${value}`);
  const target = path.resolve(path.dirname(file), decodeURIComponent(parts[1]));
  const repo = path.dirname(root);
  if (!inside(repo,target) || !fs.existsSync(target) || !inside(fs.realpathSync(repo),fs.realpathSync(target))) throw Error(`${file}: missing or out-of-site resource ${value}`);
  return path.relative(root,target).split(path.sep).map(encodeURIComponent).join('/')+(parts[2]||'');
}

export function renderMarkdown(markdown, file, root) {
  const parser = new Marked({gfm:true, renderer:{
    html({text}) { return escape(text); },
    link({href,title,tokens}) {
      return `<a href="${escape(resourceUrl(href,file,root))}"${title ? ` title="${escape(title)}"` : ''}>${this.parser.parseInline(tokens)}</a>`;
    },
    image({href,title,text}) {
      return `<img src="${escape(resourceUrl(href,file,root,true))}" alt="${escape(text)}"${title ? ` title="${escape(title)}"` : ''} loading="lazy">`;
    },
    paragraph({tokens}) {
      if (tokens.length===1 && tokens[0].type==='image') {
        const token=tokens[0];
        return `<figure class="news-figure">${this.image(token)}${token.title ? `<figcaption>${escape(token.title)}</figcaption>` : ''}</figure>\n`;
      }
      return `<p>${this.parser.parseInline(tokens)}</p>\n`;
    },
  }});
  return parser.parse(markdown);
}

export function build(root=siteRoot) {
  const content = path.join(root,'content/news');
  const articles = [];
  for (const entry of fs.readdirSync(content,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))) {
    if (!entry.isDirectory() || entry.name.startsWith('.') || entry.name.startsWith('_')) continue;
    const dir=path.join(content,entry.name);
    const translations={};
    for (const lang of ['zh','en']) {
      const file=path.join(dir,lang+'.md');
      if (fs.existsSync(file)) {
        const {meta,markdown}=readArticle(file);
        translations[lang]={...meta,cover:meta.cover ? resourceUrl(meta.cover,file,root,true) : '',body:renderMarkdown(markdown,file,root)};
      }
    }
    const languages=Object.keys(translations);
    if (!languages.length) continue;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.name)) throw Error(`${dir}: folder name must use lowercase letters, numbers and hyphens`);
    if (languages.length===2 && translations.zh.date!==translations.en.date) throw Error(`${dir}: zh/en dates must match`);
    const first=translations.zh||translations.en;
    const item={slug:entry.name,date:first.date,cover:first.cover};
    for (const key of ['title','summary','coverAlt','badge','body']) {
      item[key]=Object.fromEntries(['zh','en'].map(lang=>[lang,(translations[lang]||first)[key]||'']));
    }
    articles.push(item);
  }
  articles.sort((a,b)=>b.date.localeCompare(a.date)||a.slug.localeCompare(b.slug));
  const output=path.join(root,'data/news.js');
  const text='// Generated by scripts/update-news.mjs. Edit content/news/<slug>/zh.md or en.md.\nwindow.SEDS_DATA = window.SEDS_DATA || {};\nwindow.SEDS_DATA.news = '+JSON.stringify(articles,null,2)+';\n';
  fs.mkdirSync(path.dirname(output),{recursive:true});
  if (!fs.existsSync(output) || fs.readFileSync(output,'utf8')!==text) {
    const temp=output+`.${process.pid}.tmp`;
    try { fs.writeFileSync(temp,text); fs.renameSync(temp,output); }
    finally { if (fs.existsSync(temp)) fs.unlinkSync(temp); }
  }
  return articles.length;
}

function snapshot(root) {
  const result=[];
  const walk=dir=>{
    for (const entry of fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))) {
      if (entry.name.startsWith('.') || entry.name.startsWith('_') || entry.name.startsWith('~')) continue;
      const file=path.join(dir,entry.name);
      if (entry.isDirectory()) walk(file);
      else if (entry.isFile()) {const stat=fs.statSync(file,{bigint:true});result.push([file,String(stat.mtimeNs),String(stat.size)]);}
    }
  };
  walk(path.join(root,'content/news'));
  return JSON.stringify(result);
}

export async function watch(root=siteRoot, interval=500, signal) {
  console.log(`Watching ${path.join(root,'content/news')}. Save Markdown to rebuild; Ctrl+C to stop.`);
  let observed,applied,lastError;
  while (!signal?.aborted) {
    try {
      const current=snapshot(root);
      if (current===observed && current!==applied) {
        const count=build(root);
        applied=current;lastError=undefined;
        console.log(`Updated ${count} news article(s). Refresh your browser.`);
      }
      observed=current;
    } catch(error) {
      if (lastError!==error.message) console.error(`Waiting for valid content; previous data retained: ${error.message}`);
      lastError=error.message;
    }
    await new Promise(resolve=>setTimeout(resolve,interval));
  }
}

if (process.argv[1] && import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href) {
  const args=process.argv.slice(2);
  if (args.some(arg=>arg!=='--watch')) {console.error('Usage: node scripts/update-news.mjs [--watch]');process.exitCode=1;}
  else if (args.includes('--watch')) {
    const controller=new AbortController();
    process.once('SIGINT',()=>controller.abort());
    await watch(siteRoot,500,controller.signal);
  } else {
    try {console.log(`Updated ${build()} news article(s). Refresh your browser.`);}
    catch(error) {console.error(`Update failed; previous data retained: ${error.message}`);process.exitCode=1;}
  }
}
