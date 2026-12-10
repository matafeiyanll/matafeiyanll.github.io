// Both websites read the same generated Excel snapshot. Never duplicate bug data here.
(() => {
  'use strict';
  const S = window.SEDS;
  const { $, esc, t } = S;
  const bugs = window.BUG_DATA || [];
  const pageSize = 30;
  let page = 1;
  const fields = [['method','Method'],['program','Program'],['status','Status']];

  function options() {
    for (const [id,key] of fields) {
      const select = $('#bug-'+id);
      const current = select.value;
      const values = [...new Set(bugs.map(bug => bug[key]))].filter(Boolean).sort();
      select.innerHTML = `<option value="all">${t('全部','All')}</option>` + values.map(value => `<option value="${esc(value)}">${esc(value)}</option>`).join('');
      select.value = current || 'all';
    }
  }

  function matchingRows() {
    const term = $('#bug-search').value.trim().toLowerCase();
    return bugs.filter(bug =>
      (!term || ['Bug ID','Program','Method','Bug Type','Status'].some(key => String(bug[key]).toLowerCase().includes(term))) &&
      fields.every(([id,key]) => $('#bug-'+id).value === 'all' || $('#bug-'+id).value === bug[key]));
  }

  function row(bug) {
    const link = /^https?:\/\//i.test(bug['Bug Link']) ? bug['Bug Link'] : null;
    const statusClass = String(bug.Status).toLowerCase().replaceAll(' ','-');
    return `<tr><td>${esc(bug['Bug ID'])}</td><td>${esc(bug.Program)}</td><td>${esc(bug['Bug Type'])}</td>
      <td class="bug-${esc(statusClass)}">${esc(bug.Status)}</td><td>${esc(bug.Method)}</td>
      <td>${link ? `<a href="${esc(link)}" target="_blank" rel="noopener noreferrer">${t('查看','View')}</a>` : '—'}</td></tr>`;
  }

  function renderRows() {
    $('#bugs-title').textContent = t(`漏洞列表（${bugs.length}）`, `Discovered bugs (${bugs.length})`);
    const rows = matchingRows();
    const pages = Math.max(1, Math.ceil(rows.length/pageSize));
    page = Math.min(page,pages);
    $('#bug-count').textContent = t(`共 ${rows.length} 条记录 / 全部 ${bugs.length} 条`, `${rows.length} of ${bugs.length} records`);
    $('#bug-page').textContent = `${page} / ${pages}`;
    $('#prev-bugs').disabled = page === 1;
    $('#next-bugs').disabled = page === pages;
    $('#bug-rows').innerHTML = rows.slice((page-1)*pageSize,page*pageSize).map(row).join('') ||
      `<tr><td colspan="6">${t('没有找到匹配的漏洞。','No matching bugs.')}</td></tr>`;
  }

  S.features.bugs = {
    render() { options(); renderRows(); },
    init() {
      ['bug-search','bug-method','bug-program','bug-status'].forEach(id =>
        $('#'+id).addEventListener(id === 'bug-search' ? 'input' : 'change', () => { page=1; renderRows(); }));
      $('#reset-bugs').addEventListener('click', () => {
        $('#bug-search').value = '';
        fields.forEach(([id]) => { $('#bug-'+id).value = 'all'; });
        page = 1;
        renderRows();
      });
      $('#prev-bugs').addEventListener('click', () => { page--; renderRows(); });
      $('#next-bugs').addEventListener('click', () => { page++; renderRows(); });
    }
  };
})();
