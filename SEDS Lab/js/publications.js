// Publication and patent rendering, independent of page shell and content records.
(() => {
  'use strict';
  const S = window.SEDS;
  const { $, esc, t } = S;

  function paper(item) {
    const type = item.type === 'conference' ? t('会议','Conference') : t('期刊','Journal');
    const status = {review:'Under Review',accept:'Accept'}[item.status];
    return `<article class="publication">
      <h4><span class="pub-type-label">${type}</span>${esc(item.title)}</h4>
      <p>${esc(item.authors)}</p>
      <p class="venue"><strong>${esc(item.venue)} ${item.year}</strong>: ${esc(item.venueFull)}</p>
      <div class="pub-meta">
        <span class="status-${esc(item.status)}">${status}</span>
        ${item.award ? '<span class="award">Jay Lepreau Best Paper Award</span>' : ''}
        ${item.pdf ? `<a href="${esc(S.safeUrl(item.pdf))}" target="_blank" rel="noopener">PDF</a>` : ''}
      </div>
    </article>`;
  }

  function patents() {
    const items = window.SEDS_DATA.patents.map(item => `<li class="patent-entry">
      <span>${esc(S.local(item.title))}</span>${item.number && item.authors ? `<span class="patent-authors">${esc(item.authors)}</span>` : ''}
      ${item.number ? `<a href="https://patents.google.com/patent/${encodeURIComponent(item.number)}/zh" target="_blank" rel="noopener">${esc(item.number)}</a>` : ''}
    </li>`).join('');
    return `<section class="patents"><h2>${t('专利','Patents')}</h2><ul>${items}</ul></section>`;
  }

  function render() {
    const type = $('#pub-type').value;
    const status = $('#pub-status').value;
    $('#pub-status').disabled = type === 'patent';
    const items = window.SEDS_DATA.publications.filter(item =>
      (type === 'all' || type === item.type) && (status === 'all' || status === item.status));
    const years = [...new Set(items.map(item => item.year))].sort((a,b) => b-a);
    let html = years.map(year => `<div class="pub-year"><h2>${year}</h2><div>${items.filter(item => item.year === year).map(paper).join('')}</div></div>`).join('');
    if ((type === 'all' && status === 'all') || type === 'patent') html += patents();
    $('#publication-list').innerHTML = html || `<p class="empty">${t('暂无符合条件的成果。','No matching publications.')}</p>`;
  }

  S.features.publications = {
    paper,
    render,
    init() {
      ['pub-type','pub-status'].forEach(id => $('#'+id).addEventListener('change', render));
    }
  };
})();
