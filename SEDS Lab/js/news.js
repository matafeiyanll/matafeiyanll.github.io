(() => {
  'use strict';
  const S = window.SEDS;
  const { $, esc, t, local, safeUrl } = S;
  const text = value => esc(local(value));
  const url = value => esc(safeUrl(value));
  const records = () => [...window.SEDS_DATA.news].sort((a,b) => b.date.localeCompare(a.date));
  const href = item => '#news/' + encodeURIComponent(item.slug);

  function block(item) {
    switch (item.type) {
      case 'heading': return `<h2>${text(item.text)}</h2>`;
      case 'paragraph': return `<p>${text(item.text)}</p>`;
      case 'image': return `<figure class="news-figure"><a href="${url(item.src)}" target="_blank" rel="noopener"><img src="${url(item.src)}" alt="${text(item.alt)}" loading="lazy"></a><figcaption>${text(item.caption)} ${item.source ? `<a href="${url(item.source)}" target="_blank" rel="noopener">${t('来源','Source')}</a>` : ''}</figcaption></figure>`;
      case 'stats': return `<dl class="news-stats">${item.items.map(stat=>`<div><dt>${text(stat.label)}</dt><dd>${text(stat.value)}</dd></div>`).join('')}</dl>`;
      default: return '';
    }
  }

  function render() {
    const news = records();
    $('#news-list').innerHTML = news.map(item => `<a class="news-card" href="${href(item)}"><div class="news-card-art">${item.cover ? `<img src="${url(item.cover)}" alt="${text(item.coverAlt)}" loading="lazy">` : `<strong>SEDS Lab</strong>`}</div><div class="news-card-copy"><time datetime="${esc(item.date)}">${esc(item.date)}</time><h2>${text(item.title)}</h2><p>${text(item.summary)}</p><span class="read-more">${t('阅读全文','Read the story')}</span></div></a>`).join('') || `<p class="empty">${t('暂无新闻。','No news yet.')}</p>`;
    const latest = news[0];
    $('#latest-news').hidden = !latest;
    $('#latest-news').innerHTML = latest ? `<span class="eyebrow">LATEST NEWS</span><time datetime="${esc(latest.date)}">${esc(latest.date)}</time><a href="${href(latest)}">${text(latest.title)}</a>${latest.badge ? `<span class="award">${text(latest.badge)}</span>` : ''}` : '';
  }

  function detail(slug) {
    const item = records().find(item => item.slug === slug);
    const back = `<a href="#news" class="back-news">${t('返回新闻动态','Back to news')}</a>`;
    // body is generated locally from Markdown; raw HTML and unsafe URLs are rejected/escaped by the importer.
    const body = item?.body ? `<div class="news-body">${local(item.body)}</div>` : (item?.blocks || []).map(block).join('');
    $('#news-detail').innerHTML = item ? `${back}<p class="eyebrow">SEDS LAB · NEWS</p><h1>${text(item.title)}</h1><time datetime="${esc(item.date)}">${esc(item.date)}</time>${body}${item.links?.length ? `<div class="article-links">${item.links.map(link=>`<a href="${url(link.url)}">${text(link.label)}</a>`).join('')}</div>` : ''}` : `${back}<h1>${t('未找到这篇新闻','News article not found')}</h1>`;
    return item ? local(item.title) : t('新闻未找到','News not found');
  }
  S.features.news = { render, detail };
})();
