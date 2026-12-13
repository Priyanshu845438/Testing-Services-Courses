const assert = require('node:assert/strict')
const { test } = require('node:test')
const { bookTickets } = require('../booking.js')

test('accepts the bottom of the range', () => {
  assert.deepEqual(bookTickets(1), { ok: true, message: 'Booked 1 ticket.' })
})

test('accepts the top of the range', () => {
  assert.deepEqual(bookTickets(5), { ok: true, message: 'Booked 5 tickets.' })
})

for (const [label, quantity] of [
  ['a count below the range', 0],
  ['a count above the range', 6],
  ['a fractional count', 2.5],
  ['a missing numeric value', NaN],
]) {
  test(`rejects ${label}`, () => {
    assert.deepEqual(bookTickets(quantity), {
      ok: false,
      message: 'Enter a whole number from 1 to 5.',
    })
  })
}
