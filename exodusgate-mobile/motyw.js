// Zapis wspólnego motywu witryny w przeglądarce.
const poleMotywu = document.querySelector('#motyw')
const kluczMotywu = 'belina-motyw'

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
