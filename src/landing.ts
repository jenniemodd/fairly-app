import './landing.scss'

// ======================
// KALKYLATORN PÅ STARTSIDAN
// Exempel: Anna tjänar 60 % och Erik 40 % av hushållets inkomst.
// ======================

const SHARE_A = 0.6

const rangeInput =
  document.querySelector<HTMLInputElement>('#calc-range')!

const formatKr = (value: number) =>
  `${Math.round(value).toLocaleString('sv-SE')} kr`

const updateCalculator = () => {
  const total = Number(rangeInput.value)

  document
    .querySelectorAll<HTMLElement>('[data-calc="total"]')
    .forEach(el => (el.textContent = formatKr(total)))

  document.querySelector<HTMLElement>('[data-calc="a"]')!.textContent =
    formatKr(total * SHARE_A)

  document.querySelector<HTMLElement>('[data-calc="b"]')!.textContent =
    formatKr(total * (1 - SHARE_A))
}

rangeInput.addEventListener('input', updateCalculator)
updateCalculator()

// Årtal i sidfoten
document.querySelector('#year')!.textContent =
  String(new Date().getFullYear())
