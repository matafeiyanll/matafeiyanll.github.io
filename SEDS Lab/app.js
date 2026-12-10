// Mount page templates once; feature modules own their data and event handlers.
(() => {
  'use strict';
  const S = window.SEDS;
  const { $, t } = S;
  $('#main').innerHTML = Object.values(S.templates).join('\n');

  function route() {
    const hash = location.hash.slice(1) || 'home';
    let slug = null;
    let detailFeature = null;
    try {
      if (hash.startsWith('news/')) { detailFeature = 'news'; slug = decodeURIComponent(hash.slice(5)); }
      else if (hash.startsWith('research/')) { detailFeature = 'research'; slug = decodeURIComponent(hash.slice(9)); }
      else if (hash === 'news-valscope') { detailFeature = 'news'; slug = 'valscope'; } // Existing links remain valid.
    } catch { slug = ''; }
    const page = detailFeature ? detailFeature + '-detail' : Object.hasOwn(S.templates, hash) && !hash.endsWith('-detail') ? hash : 'home';
    document.querySelectorAll('[data-page]').forEach(el => { el.hidden = el.dataset.page !== page; });
    document.querySelectorAll('nav a').forEach(link => {
      const active = link.hash === '#' + (detailFeature || page);
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
    const titles = {home:t('首页','Home'),research:t('研究方向','Research'),team:t('团队成员','People'),publications:t('科研成果','Publications'),news:t('新闻动态','News'),bugs:t('漏洞列表','Bugs'),contact:t('联系我们','Contact')};
    const title = detailFeature ? S.features[detailFeature].detail(slug) : titles[page];
    document.title = title + ' | SEDS Lab';
  }

  function render() {
    document.documentElement.lang = S.lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-zh]').forEach(el => { el.innerHTML = el.dataset[S.lang]; });
    $('#language').textContent = t('English', '中文');
    $('#language').setAttribute('aria-label', t('Switch to English','切换为中文'));
    Object.values(S.features).forEach(feature => feature.render?.());
    route();
  }
  Object.values(S.features).forEach(feature => feature.init?.());
  $('#language').addEventListener('click', () => {
    S.lang = S.lang === 'zh' ? 'en' : 'zh';
    try { localStorage.setItem('seds-lang', S.lang); } catch {}
    render();
  });
  window.addEventListener('hashchange', () => { route(); window.scrollTo(0,0); $('#main').focus({preventScroll:true}); });
  S.render = render;
  render();
})();
