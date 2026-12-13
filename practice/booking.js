function bookTickets(quantity, maximum = 5) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > maximum) {
    return { ok: false, message: 'Enter a whole number from 1 to 5.' }
  }

  const noun = quantity === 1 ? 'ticket' : 'tickets'
  return { ok: true, message: `Booked ${quantity} ${noun}.` }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { bookTickets }
}

if (typeof document !== 'undefined') {
  const form = document.querySelector('form')
  const input = document.querySelector('#quantity')
  const output = document.querySelector('#result')
  const practiceBug = new URLSearchParams(window.location.search).get('bug') === '1'

  form.addEventListener('submit', event => {
    event.preventDefault()
    const booking = bookTickets(input.valueAsNumber, practiceBug ? 6 : 5)
    input.setAttribute('aria-invalid', String(!booking.ok))
    output.textContent = booking.message
  })
}
