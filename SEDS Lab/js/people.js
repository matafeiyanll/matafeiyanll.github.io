// Member rendering has no school, degree or research-topic configuration.
// All display text is supplied by data/people.js.
(() => {
  'use strict';
  const S = window.SEDS;
  const { $, esc, t, local } = S;
  const text = value => esc(local(value));

  // A filename is enough for photos stored in assets/people/.
  // Full relative paths used by existing records remain supported.
  function photoUrl(value) {
    if (!value) return 'assets/avatar.svg';
    if (!/[\\/:]/.test(value)) return 'assets/people/' + encodeURIComponent(value);
    return S.safeUrl(value) || 'assets/avatar.svg';
  }

  function card(person) {
    const photo = photoUrl(person.photo);
    const alt = local(person.name) + (person.photo ? '' : t(' 照片占位', ' photo placeholder'));
    return `<article class="person" data-person-id="${esc(person.id)}">
      <img src="${esc(photo)}" alt="${esc(alt)}" loading="lazy">
      <h3>${text(person.name)}</h3>
      <p>${text(person.school)}</p>
      ${person.level ? `<p class="role">${text(person.level)}</p>` : ''}
      ${person.period ? `<p>${t('指导时间：','Mentoring: ')}${text(person.period)}</p>` : ''}
      ${person.research ? `<p class="topic">${text(person.research)}</p>` : ''}
      ${person.links?.length ? `<div class="person-links">${person.links.map(link => `<a href="${esc(S.safeUrl(link.url))}">${text(link.label)}</a>`).join('')}</div>` : ''}
    </article>`;
  }

  function render() {
    const leaders = window.SEDS_DATA.leaders || [];
    $('#leaders-section').hidden = leaders.length === 0;
    $('#leaders').innerHTML = leaders.map(card).join('');
    for (const current of [true, false]) {
      const people = window.SEDS_DATA.people.filter(person => person.current === current);
      const group = current ? 'current' : 'former';
      $(`#${group}-count`).textContent = people.length + t(' 位', ' people');
      $(`#${group}-team`).innerHTML = people.map(card).join('');
    }
    document.querySelectorAll('#leaders img, #current-team img, #former-team img').forEach(image => {
      image.addEventListener('error', () => {
        image.src = 'assets/avatar.svg';
        image.alt += t('（照片暂缺）', ' (photo unavailable)');
      }, { once: true });
    });
  }
  S.features.people = { render };
})();
