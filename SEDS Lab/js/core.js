// Shared utilities and feature registry. Feature modules have isolated state.
window.SEDS = {
  templates: {},
  features: {},
  lang: 'zh',
  $: selector => document.querySelector(selector),
  esc: value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
  t: (zh, en) => window.SEDS.lang === 'zh' ? zh : en,
  local: value => typeof value === 'object' && value !== null
    ? ([value[window.SEDS.lang], value.en, value.zh].find(text => typeof text === 'string' && text.trim()) ?? '')
    : (value ?? ''),
  safeUrl: value => /^(?:https?:|mailto:|#|\.\.?\/|assets\/|content\/news\/)/i.test(String(value)) ? String(value) : '',
};
try { window.SEDS.lang = localStorage.getItem('seds-lang') === 'en' ? 'en' : 'zh'; } catch {}
