// Run with Node and Playwright. Set PLAYWRIGHT_MODULE to a package path if needed.
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const assert = require('node:assert/strict');
let playwright;
try { playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright'); }
catch { playwright = require(path.join(process.env.USERPROFILE, '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')); }
const root = path.resolve(__dirname, '..');
const base = pathToFileURL(path.join(root,'index.html')).href;

(async () => {
  const browser = await playwright.chromium.launch({headless:true,channel:'msedge'});
  try {
    const page = await browser.newPage({viewport:{width:1440,height:1000}});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('requestfailed', request => errors.push(request.url()));
    await page.goto(base);
    await page.locator('[data-page="home"]:visible').waitFor();
    assert.equal(await page.locator('#current-team .person, #former-team .person').count(),22);
    assert.equal(await page.locator('.publication').count(),22);
    assert.equal(await page.locator('.patent-entry').count(),13);
    await page.locator('nav a[href="#publications"]').click();
    await page.locator('[data-page="publications"]:visible').waitFor();
    const icde = page.locator('.publication').filter({hasText:'State-Induced Approximate Metamorphic Testing'});
    assert.equal(await icde.locator('.venue').textContent(),'ICDE 2027: In Proceedings of the 43rd IEEE International Conference on Data Engineering, May, 2027');
    assert.deepEqual([...new Set(await page.locator('.pub-meta > span:first-child').allTextContents())].sort(),['Accept','Under Review']);
    assert.match(await page.locator('.patent-entry').first().textContent(),/基于语义检查点/);
    await page.click('#language');
    assert.match(await page.locator('.patent-entry').first().textContent(),/A Method for Detecting Logical Bugs/);
    assert(!/基于语义检查点/.test(await page.locator('.patent-entry').first().textContent()));
    await page.selectOption('#pub-status','accept');
    assert.equal(await page.locator('.publication').count(),12);
    await page.click('#language');
    assert.equal(await page.locator('.publication').count(),12);
    await page.selectOption('#pub-status','all');
    assert.equal(await page.locator('nav').evaluate(el=>getComputedStyle(el.parentElement).backgroundColor),'rgb(52, 74, 124)');
    await page.locator('nav a[href="#news"]').click();
    await page.locator('.news-card:visible').waitFor();
    await page.click('.news-card');
    await page.locator('.news-detail:visible').waitFor();
    assert.equal(await page.locator('.news-figure').count(),2);
    for (const img of await page.locator('.news-figure img').all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate(el=>el.decode());
    }
    assert((await page.locator('#news-detail').textContent()).includes('67'));
    await page.locator('.back-news').click();
    await page.locator('.news-card:visible').waitFor();

    // New content needs only a data record, including undergraduate members.
    await page.evaluate(() => {
      SEDS_DATA.people.push({id:'test-person',name:'Example Person',school:'Example University',level:{zh:'本科生',en:'Undergraduate student'},period:'Dec 2026 - Present',research:'database testing',current:true,photo:null});
      SEDS_DATA.news.push({slug:'new-story',date:'2026-12-10',title:{zh:'新增新闻测试',en:'New story'},summary:{zh:'摘要',en:'Summary'},blocks:[{type:'paragraph',text:{zh:'新正文',en:'New body'}}],links:[]});
      SEDS.render();
    });
    assert.equal(await page.locator('#current-team .person, #former-team .person').count(),23);
    assert.match(await page.locator('[data-person-id="test-person"]').textContent(), /本科生/);
    assert.equal(await page.locator('.news-card').count(),2);
    assert.match(await page.locator('#latest-news').textContent(),/新增新闻测试/);
    await page.click('.news-card[href="#news/new-story"]');
    await page.locator('#news-detail').getByText('新正文',{exact:true}).waitFor();
    await page.click('#language');
    await page.locator('#news-detail').getByText('New body',{exact:true}).waitFor();
    await page.goto(base+'#news/missing');
    await page.locator('#news-detail').getByText('News article not found',{exact:true}).waitFor();
    await page.goto(base+'#news-valscope');
    await page.locator('.news-figure').first().waitFor();

    await page.goto(base+'#bugs');
    await page.fill('#bug-search','MDEV-32980');
    assert.equal(await page.locator('#bug-rows tr').count(),1);
    await page.fill('#bug-search','no-matching-bug');
    assert.match(await page.locator('#bug-rows').textContent(), /No matching/);
    await page.click('#reset-bugs');
    await page.click('#next-bugs');
    assert.match(await page.locator('#bug-page').textContent(),/^2/);
    await page.goto(base+'#publications');
    await page.selectOption('#pub-status','review');
    assert.equal(await page.locator('.publication').count(),10);

    for(const width of [390,768]) {
      await page.setViewportSize({width,height:900});
      for(const language of ['zh-CN','en']) {
        if(await page.locator('html').getAttribute('lang')!==language) await page.click('#language');
        for(const route of ['home','research','team','publications','news','news/valscope','bugs','contact']) {
          await page.goto(base+'#'+route);
          assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${width} ${language} ${route}`);
        }
      }
    }
    await page.setViewportSize({width:1440,height:1000});
    if(await page.locator('html').getAttribute('lang')!=='zh-CN') await page.click('#language');
    await page.reload(); // Discard in-memory test records before deliverable screenshots.
    assert.equal(await page.locator('#current-team .person, #former-team .person').count(),22);
    const output=process.env.SEDS_SCREENSHOTS;
    if(output){fs.mkdirSync(output,{recursive:true});for(const route of ['home','news/valscope','publications']){await page.goto(base+'#'+route);await page.screenshot({path:path.join(output,route.replace('/','-')+'.png'),fullPage:true});}}
    assert.deepEqual(errors,[]);
    // The original tracker also uses the generated manifest offline, without a CDN.
    const tracker = await browser.newPage();
    await tracker.route('https://cdn.jsdelivr.net/**', route => route.fulfill({status:200,body:''}));
    await tracker.goto(pathToFileURL(path.join(root,'../founded bug/index.html')).href);
    assert.equal(await tracker.locator('#total-count').textContent(),'689');
    assert.equal(await tracker.locator('#downloads a').count(),12);
    console.log('PASS: content insertion, 22 people / 22 papers / 13 patents, news images and dynamic routes, language, filters, pagination, original palette, desktop and mobile layouts.');
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exit(1)});
