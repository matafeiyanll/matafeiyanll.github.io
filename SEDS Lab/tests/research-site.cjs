const path=require('node:path');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
let playwright;
try{playwright=require(process.env.PLAYWRIGHT_MODULE||'playwright');}
catch{playwright=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));}
const root=path.resolve(__dirname,'..');
const base=pathToFileURL(path.join(root,'index.html')).href;
(async()=>{
  const browser=await playwright.chromium.launch({channel:'msedge',headless:true});
  try{
    const page=await browser.newPage({viewport:{width:1440,height:1050}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('requestfailed',r=>errors.push(r.url()));
    await page.goto(base+'#research');
    assert.equal(await page.locator('.research-card').count(),4);
    const ids=await page.evaluate(()=>SEDS_DATA.research.map(a=>a.id));
    for(const id of ids){
      await page.goto(base+'#research');
      await page.locator(`.research-card[href="#research/${id}"]`).click();
      assert.equal(await page.locator('nav a[aria-current="page"]').getAttribute('href'),'#research');
      for(const lang of ['zh-CN','en']){
        if(await page.locator('html').getAttribute('lang')!==lang)await page.click('#language');
        const expected=await page.evaluate(id=>SEDS_DATA.publications.filter(p=>(p.topics||[]).includes(id)).length,id);
        assert.equal(await page.locator('#research-detail .publication').count(),expected);
        const years=await page.locator('#research-detail .pub-year > h2').allTextContents();
        assert.deepEqual(years,[...years].sort().reverse());
        if(id==='database-security'){
          assert.equal(await page.locator('.research-platform').count(),2);
          const images=page.locator('.research-platform img');
          assert.equal(await images.count(),2);
          for(const img of await images.all()){
            await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());
            assert(await img.evaluate(el=>el.naturalWidth>0));
            const ratio=await img.evaluate(el=>el.getBoundingClientRect().width/el.getBoundingClientRect().height-el.naturalWidth/el.naturalHeight);
            assert(Math.abs(ratio)<0.01,'Database diagrams preserve their full aspect ratio');
          }
          assert.equal(await page.locator('#research-detail .publication').filter({hasText:'DLBench:'}).count(),1);
        }
        if(id==='text-to-sql'){
          const img=page.locator('.research-diagram img');await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());
          assert.equal(await img.evaluate(el=>el.naturalWidth),1305);
          assert.equal(await page.locator('.research-diagram-frame').getAttribute('href'),'assets/research/dataloom-overview.jpg');
        }
        for(const width of [390,768,1440]){
          await page.setViewportSize({width,height:1050});
          assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id+' '+lang+' '+width);
        }
      }
    }
    await page.goto(base+'#research/missing');
    await page.locator('#research-detail h1').getByText('Research area not found',{exact:true}).waitFor();
    await page.goto(base+'#research/%ZZ');
    await page.locator('#research-detail h1').getByText('Research area not found',{exact:true}).waitFor();
    await page.goto(base+'#news-valscope');
    await page.locator('.news-body').waitFor();
    assert.equal(await page.locator('nav a[aria-current="page"]').getAttribute('href'),'#news');
    await page.goto(base+'#publications');
    const total=await page.evaluate(()=>SEDS_DATA.publications.length);
    assert.equal(await page.locator('#publication-list .publication').count(),total);
    // Association changes immediately update the detail without copying paper metadata.
    await page.evaluate(()=>{SEDS_DATA.publications.push({title:'Association test',authors:'Example',venue:'TEST',venueFull:'Full venue',year:2028,type:'conference',status:'review',topics:['text-to-sql']});});
    await page.goto(base+'#research/text-to-sql');
    assert.match(await page.locator('#research-detail .publication').first().textContent(),/Association test/);
    await page.reload();
    if(await page.locator('html').getAttribute('lang')!=='zh-CN')await page.click('#language');
    fs.mkdirSync(path.join(root,'test-output'),{recursive:true});
    for(const route of ['research','research/database-security','research/text-to-sql']){
      await page.goto(base+'#'+route);
      for(const img of await page.locator('[data-page]:not([hidden]) .research-diagram img').all()){
        await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());
      }
      await page.evaluate(()=>{document.activeElement.blur();window.scrollTo(0,0);});
      await page.screenshot({path:path.join(root,'test-output',route.replace('/','-')+'.png'),fullPage:true});
    }
    await page.setViewportSize({width:390,height:900});
    await page.screenshot({path:path.join(root,'test-output/research-mobile.png'),fullPage:true});
    assert.deepEqual(errors,[]);
    console.log('Research checks passed: four routes, bilingual content, paper associations/sorting, image loading, responsive layout, unknown routes and existing news/publications.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
