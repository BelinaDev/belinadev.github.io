// Wybór języka działa lokalnie. Odnośniki pozostają dostępne bez skryptów.
const menu = document.querySelector('.lang')
const opcje = [...menu.querySelectorAll('[hreflang]')]
const dopasuj = jezyk => {
  const kod = jezyk.toLowerCase().replace(/^no(-|$)/, 'nb$1').replace(/^iw(-|$)/, 'he$1').replace(/^in(-|$)/, 'id$1')
  const baza = kod.split('-')[0]
  if (baza === 'zh') return /-(hant|tw|hk|mo)(-|$)/.test(kod) ? 'zh-TW' : 'zh-CN'
  if (baza === 'pt') return kod.startsWith('pt-br') ? 'pt-BR' : 'pt-PT'
  return opcje.find(a => a.hreflang.split('-')[0] === baza)?.hreflang
}
const klucz = 'zdalna-migawka-jezyk'
let wybor
try { wybor = localStorage.getItem(klucz) } catch {}
const domyslny = (navigator.languages || [navigator.language]).map(dopasuj).find(Boolean) || 'en'
const auto = menu.querySelector('[data-auto]')
auto.href = opcje.find(a => a.hreflang === domyslny).href
menu.addEventListener('click', e => {
  const a = e.target.closest('a')
  if (!a) return
  try {
    if (a === auto) localStorage.removeItem(klucz)
    else localStorage.setItem(klucz, a.hreflang)
  } catch {}
})
// Bezpośrednie adresy tłumaczeń mają pierwszeństwo przed automatyką.
if (document.documentElement.lang === 'en' && !location.pathname.endsWith('index.html')) {
  const cel = opcje.find(a => a.hreflang === (wybor || domyslny))
  if (cel && cel.hreflang !== 'en') location.replace(cel.href + location.hash)
}


// Ten sam zapis motywu działa na stronie głównej i w dokumentacji.
const kluczMotywu = 'belina-motyw'
const suwakMotywu = document.createElement('label')
suwakMotywu.className = 'suwak'
const poPolsku = document.documentElement.lang === 'pl'
suwakMotywu.innerHTML = poPolsku
  ? '<span data-lewa>Granat</span><input type="checkbox" role="switch" aria-label="Biały motyw"><span data-prawa>Biel</span>'
  : '<span aria-hidden="true" data-lewa>☾</span><input type="checkbox" role="switch" aria-label="Light theme"><span aria-hidden="true" data-prawa>☀</span>'
menu.before(suwakMotywu)
const poleMotywu = suwakMotywu.querySelector('input')
function ustawMotyw(bialy) {
  poleMotywu.checked = bialy
  document.documentElement.dataset.motyw = bialy ? 'bialy' : 'granat'
}
let zapisanyMotyw
try { zapisanyMotyw = localStorage.getItem(kluczMotywu) } catch {}
ustawMotyw(zapisanyMotyw === 'bialy')
poleMotywu.addEventListener('change', () => {
  ustawMotyw(poleMotywu.checked)
  try { localStorage.setItem(kluczMotywu, document.documentElement.dataset.motyw) } catch {}
})
