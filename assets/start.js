// Tylko projekty z adresem dokumentacji otrzymują aktywny odnośnik.
const projekty = [
  { nazwa: 'Zdalna Migawka', en: 'Remote Shutter', adres: 'zdalna-migawka/' },
  { nazwa: 'WiZ Bridge' },
  { nazwa: 'ExodusGate' },
  { nazwa: 'Boostica' },
  { nazwa: 'Intercipere' }
]
const suwakJezyka = document.querySelector("#jezyk")
const klucz = 'belina-jezyk'
function wyswietl(jezyk) {
  const en = jezyk === 'en'
  document.documentElement.lang = jezyk
  document.querySelector('#granat').textContent = en ? 'Navy' : 'Granat'
  document.querySelector('#biel').textContent = en ? 'White' : 'Biel'
  document.title = 'Belina-Dev · ' + (en ? 'Projects' : 'Projekty')
  document.querySelector('h2').textContent = en ? 'Projects' : 'Projekty'
  document.querySelector('#opis').textContent = en
    ? 'I build apps for computers, phones and smartwatches. Find user guides, documentation and privacy information here.'
    : 'Tworzę aplikacje na komputery, smartfony i zegarki. Znajdziesz tu instrukcje obsługi, dokumentację i informacje o prywatności.'
  document.querySelector('#motyw').setAttribute('aria-label', en ? 'White theme' : 'Biały motyw')
  suwakJezyka.checked = en
  document.querySelector('#projekty').replaceChildren(...projekty.map(p => {
    const kafel = document.createElement(p.adres ? 'a' : 'article')
    if (p.adres) kafel.href = p.adres + (en ? 'index.html' : 'languages/pl/index.html')
    const stan = p.adres ? (en ? 'Documentation' : 'Dokumentacja') : (en ? 'In development' : 'W przygotowaniu')
    kafel.innerHTML = `<h3>${en && p.en || p.nazwa}</h3><small>${stan}</small>`
    return kafel
  }))
}
let jezyk = navigator.language.startsWith('pl') ? 'pl' : 'en'
try { jezyk = localStorage.getItem(klucz) || jezyk } catch {}
wyswietl(jezyk)
suwakJezyka.addEventListener('change', () => {
  const jezyk = suwakJezyka.checked ? 'en' : 'pl'
  wyswietl(jezyk)
  try { localStorage.setItem(klucz, jezyk) } catch {}
})

// Jasny motyw odpowiada włączonej pozycji suwaka.
const suwakMotywu = document.querySelector('#motyw')
const kluczMotywu = 'belina-motyw'
function ustawMotyw(bialy) {
  suwakMotywu.checked = bialy
  document.documentElement.dataset.motyw = bialy ? 'bialy' : 'granat'
}
let zapisanyMotyw
try { zapisanyMotyw = localStorage.getItem(kluczMotywu) } catch {}
ustawMotyw(zapisanyMotyw === 'bialy')
suwakMotywu.addEventListener('change', () => {
  ustawMotyw(suwakMotywu.checked)
  try { localStorage.setItem(kluczMotywu, document.documentElement.dataset.motyw) } catch {}
})
