const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const assert = require('node:assert/strict');
const vm = require('node:vm');
let playwright;
try {playwright=require(process.env.PLAYWRIGHT_MODULE||'playwright');}
catch {playwright=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));}
const root=path.resolve(__dirname,'..');
const base=pathToFileURL(path.join(root,'index.html')).href;
const dataContext={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'data/news.js'),'utf8'),dataContext);
const news=[...dataContext.window.SEDS_DATA.news].sort((a,b)=>b.date.localeCompare(a.date));
(async()=>{
  const browser=await playwright.chromium.launch({headless:true,channel:'msedge'});
  try {
    const page=await browser.newPage({viewport:{width:1440,height:1000}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('requestfailed',r=>errors.push(r.url()));
    await page.goto(base+'#news');
    await page.locator('.news-card:visible').first().waitFor();
    for(const lang of ['zh-CN','en']) {
      if(await page.locator('html').getAttribute('lang')!==lang)await page.click('#language');
      const cover=page.locator('.news-card[href="#news/valscope"] .news-card-art img');
      assert.equal(await cover.getAttribute('src'),'content/news/valscope/osdi26-award.png');
      await cover.scrollIntoViewIfNeeded();
      await cover.evaluate(img=>img.decode());
      assert(await cover.evaluate(img=>img.naturalWidth>0));
    }
    fs.mkdirSync(path.join(root,'test-output'),{recursive:true});
    await page.screenshot({path:path.join(root,'test-output/news-card.png'),fullPage:true});
    assert.equal(await page.locator('#latest-news a').getAttribute('href'),'#news/'+news[0].slug);
    assert.equal(await page.locator('.news-card').count(),news.length);
    for(const article of news) {
      const cover=page.locator(`.news-card[href="#news/${article.slug}"] .news-card-art img`);
      if(article.cover) {await cover.scrollIntoViewIfNeeded();await cover.evaluate(img=>img.decode());}
    }
    await page.locator('.news-card[href="#news/valscope"]').click();
    for(const lang of ['zh-CN','en']) {
      if(await page.locator('html').getAttribute('lang')!==lang)await page.click('#language');
      await page.locator('#news-detail .news-body').waitFor();
      assert.equal(await page.locator('.news-figure').count(),2);
      assert.equal(await page.locator('.news-figure figcaption').count(),2);
      for(const img of await page.locator('.news-figure img').all()) {await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());}
      assert.equal(await page.locator('.news-body table tbody tr').count(),3);
      assert.match(await page.locator('.news-body').textContent(),lang==='zh-CN'?/研究工作完成于厦门大学/:/work was conducted at Xiamen University/);
      assert.equal(await page.locator('.news-body a[href="../paper/osdi26.pdf"]').count(),2);
      for(const width of [390,768,1440]) {
        await page.setViewportSize({width,height:1000});
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${lang} overflow at ${width}`);
      }
    }
    await page.goto(base+'#news-valscope');
    await page.locator('.news-body').waitFor();
    await page.goto(base+'#news/missing');
    await page.locator('#news-detail').getByText('News article not found',{exact:true}).waitFor();
    await page.goto(base+'#news/valscope');
    await page.click('#language');
    await page.locator('.news-body').waitFor();
    await page.locator('#news-detail').scrollIntoViewIfNeeded();
    fs.mkdirSync(path.join(root,'test-output'),{recursive:true});
    await page.screenshot({path:path.join(root,'test-output/news-markdown.png'),fullPage:true});
    for(const article of news) {
      await page.goto(base+'#news/'+article.slug);
      for(const lang of ['zh-CN','en']) {
        if(await page.locator('html').getAttribute('lang')!==lang)await page.click('#language');
        await page.locator('.news-body').waitFor();
        assert.equal(await page.locator('#news-detail h1').textContent(),article.title[lang==='zh-CN'?'zh':'en']);
        assert.equal(await page.locator('#news-detail > time').getAttribute('datetime'),article.date);
        for(const img of await page.locator('.news-body img').all()) {await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());}
        await page.setViewportSize({width:390,height:900});
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),article.slug+' '+lang);
        await page.setViewportSize({width:1440,height:1000});
      }
    }
    assert.deepEqual(errors,[]);
    console.log('News browser checks passed: file preview, bilingual cover decoding, cards, bilingual body, images, links, legacy URL, missing article, and 390/768/1440px layouts.');
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
