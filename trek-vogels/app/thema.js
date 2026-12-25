// Licht of donker. Staat in de kop van de pagina, zodat de goede stand er al is voor er iets te zien is.
'use strict';
const NACHT = matchMedia('(prefers-color-scheme:dark)');
function themaZet(t) {
  const h = document.documentElement;
  h.dataset.thema = t === 'licht' || t === 'donker' ? t : 'auto';
  h.classList.toggle('donker', t === 'donker' || (t !== 'licht' && NACHT.matches));
}
(() => {
  let t;
  try {
    t = JSON.parse(localStorage.getItem('trek-v1'))?.thema;
  } catch (e) {}
  themaZet(t);
})();
NACHT.addEventListener('change', () => themaZet(document.documentElement.dataset.thema));
