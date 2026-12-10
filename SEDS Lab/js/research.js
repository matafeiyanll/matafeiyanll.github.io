(() => {
  'use strict';
  const S=window.SEDS;
  const {$,esc,t,local}=S;
  const text=value=>esc(local(value));
  const list=value=>value[S.lang]||value.en||value.zh||[];
  const paths={
    'database-security':'<ellipse cx="19" cy="13" rx="12" ry="5"/><path d="M7 13v19c0 3 5 5 12 5m12-24v9M7 22c0 3 5 5 12 5m8-1 8-3 8 3v8c0 5-8 10-8 10s-8-5-8-10z"/><path d="m31 33 3 3 5-6"/>',
    'text-to-sql':'<path d="M7 8h34v23H23l-9 8v-8H7zM14 16h20M14 23h11"/><path d="m31 37 4 4 7-8"/>',
    'llm-security':'<path d="m24 5 16 6v12c0 11-16 20-16 20S8 34 8 23V11z"/><rect x="17" y="16" width="14" height="13" rx="3"/><path d="M21 21h.1M27 21h.1M21 25h6M24 12v4"/>',
    'third-party-library':'<rect x="17" y="5" width="14" height="12" rx="2"/><rect x="4" y="31" width="14" height="12" rx="2"/><rect x="30" y="31" width="14" height="12" rx="2"/><path d="M24 17v7H11v7m13-7h13v7"/>',
  };
  const icon=id=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[id]||paths['text-to-sql']}</svg>`;
  const papersFor=id=>window.SEDS_DATA.publications.filter(p=>(p.topics||[]).includes(id)).sort((a,b)=>b.year-a.year);

  function render() {
    $('#research-grid').innerHTML=window.SEDS_DATA.research.map((area,index)=>`<a class="research-card" href="#research/${esc(area.id)}">
      <div class="research-card-top"><span class="research-icon">${icon(area.id)}</span><span class="research-number">0${index+1}</span></div>
      <h2>${esc(area.name)}</h2><p class="research-subtitle">${text(area.subtitle)}</p>
      <p class="research-summary">${text(area.summary)}</p>
      <div class="research-keywords">${list(area.keywords).map(word=>`<span>${esc(word)}</span>`).join('')}</div>
      <div class="research-card-bottom"><span>${t('了解研究与成果','Explore research and publications')}</span><span aria-hidden="true">↗</span></div>
    </a>`).join('');
  }

  function illustration(item) {
    if(!item)return '';
    const image=esc(S.safeUrl(item.image));
    return `<figure class="research-diagram">
        <a class="research-diagram-frame${item.crop==='dataloom'?' research-diagram-frame--dataloom':''}" href="${image}" target="_blank" rel="noopener" aria-label="${t('查看完整架构图','View the full architecture diagram')}"><img src="${image}" alt="${text(item.imageAlt)}" loading="lazy"></a>
        <figcaption>${text(item.caption)} <a href="${image}" target="_blank" rel="noopener">${t('查看原图 ↗','View full image ↗')}</a></figcaption>
      </figure>`;
  }

  function detail(id) {
    const area=window.SEDS_DATA.research.find(item=>item.id===id);
    const back=`<a href="#research" class="research-back">← ${t('全部研究方向','All research areas')}</a>`;
    if(!area) {$('#research-detail').innerHTML=back+`<h1>${t('未找到该研究方向','Research area not found')}</h1>`;return t('未找到研究方向','Research area not found');}
    const papers=papersFor(id);
    const years=[...new Set(papers.map(p=>p.year))];
    $('#research-detail').innerHTML=`${back}
      <header class="research-detail-heading"><div><p class="eyebrow">${text(area.subtitle)}</p><h1>${esc(area.name)}</h1></div></header>
      <div class="research-intro">${area.intro.map(p=>`<p>${text(p)}</p>`).join('')}</div>
      ${illustration(area.illustration)}
      ${(area.platforms||[]).map(platform=>`<section class="research-platform"><h2>${text(platform.title)}</h2><p>${text(platform.description)}</p>${illustration(platform.illustration)}</section>`).join('')}
      ${papers.length?`<section class="research-papers"><div class="research-papers-heading"><h2>${t('相关论文','Related publications')}</h2><a href="#publications">${t('全部科研成果','All publications')} ↗</a></div>
      ${years.map(year=>`<div class="pub-year"><h2>${year}</h2><div>${papers.filter(p=>p.year===year).map(S.features.publications.paper).join('')}</div></div>`).join('')}</section>`:''}`;
    return area.name;
  }
  S.features.research={render,detail};
})();
