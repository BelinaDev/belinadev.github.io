// Tylko projekty z adresem dokumentacji otrzymują aktywny odnośnik.
const projekty = [
  { nazwa: 'Zdalna Migawka', en: 'Remote Shutter', adres: 'zdalna-migawka/', ikona: 'M3 6h4l2-3h6l2 3h4q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V7q0-1 1-1ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0M19 9h.1' },
  { nazwa: 'WiZ Bridge', ikona: 'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM9 20h6m-5 2h4M9 9q3-3 6 0m-3 3h.1' },
  { nazwa: 'ExodusGate', ikona: 'M3 21h18M5 21V9a7 7 0 0 1 14 0v12M10 12h12m-4-4 4 4-4 4' },
  { nazwa: 'Boostica', ikona: 'M2 10v4m4-8v12m4-16v20m4-14v8m4-12v16m4-10v4' },
  { nazwa: 'Intercipere', ikona: 'M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5m13-3a4 4 0 1 1-8 0 4 4 0 1 1 8 0' }
]
const przyciski = document.querySelectorAll('button')
const klucz = 'belina-jezyk'
function wyswietl(jezyk) {
  const en = jezyk === 'en'
  document.documentElement.lang = jezyk
  document.title = 'Belina-Dev · ' + (en ? 'Projects' : 'Projekty')
  document.querySelector('h2').textContent = en ? 'Projects' : 'Projekty'
  document.querySelector('#opis').textContent = en
    ? 'I build apps for computers, phones and smartwatches. Find user guides, documentation and privacy information here.'
    : 'Tworzę aplikacje na komputery, smartfony i zegarki. Znajdziesz tu instrukcje obsługi, dokumentację i informacje o prywatności.'
  przyciski.forEach(b => b.setAttribute('aria-pressed', String(b.lang === jezyk)))
  document.querySelector('#projekty').replaceChildren(...projekty.map(p => {
    const kafel = document.createElement(p.adres ? 'a' : 'article')
    if (p.adres) kafel.href = p.adres + (en ? 'index.html' : 'languages/pl/index.html')
    const stan = p.adres ? (en ? 'Documentation' : 'Dokumentacja') : (en ? 'In development' : 'W przygotowaniu')
    kafel.innerHTML = `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p.ikona}"/></svg>
      <h3>${en && p.en || p.nazwa}</h3><small>${stan}</small>${p.adres ? '<b aria-hidden="true">↗</b>' : ''}`
    return kafel
  }))
}
let jezyk = navigator.language.startsWith('pl') ? 'pl' : 'en'
try { jezyk = localStorage.getItem(klucz) || jezyk } catch {}
wyswietl(jezyk)
przyciski.forEach(b => b.addEventListener('click', () => {
  wyswietl(b.lang)
  try { localStorage.setItem(klucz, b.lang) } catch {}
}))
