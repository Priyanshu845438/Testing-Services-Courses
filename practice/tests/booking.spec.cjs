const { test, expect } = require('@playwright/test')

test('can book two tickets', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Number of tickets').fill('2')
  await page.getByRole('button', { name: 'Book tickets' }).click()
  await expect(page.getByRole('status')).toHaveText('Booked 2 tickets.')
})

test('rejects six tickets', async ({ page }) => {
  await page.goto(process.env.PRACTICE_BUG === '1' ? '/?bug=1' : '/')
  await page.getByLabel('Number of tickets').fill('6')
  await page.getByRole('button', { name: 'Book tickets' }).click()
  await expect(page.getByRole('status')).toHaveText('Enter a whole number from 1 to 5.')
})

test('the API accepts the upper limit', async ({ request }) => {
  const response = await request.get('/api/booking-preview?quantity=5')
  expect(response.status()).toBe(200)
  expect(await response.json()).toEqual({ ok: true, message: 'Booked 5 tickets.' })
})

test('the API rejects a decimal quantity', async ({ request }) => {
  const response = await request.get('/api/booking-preview?quantity=2.5')
  expect(response.status()).toBe(400)
  expect(await response.json()).toEqual({ ok: false, message: 'Enter a whole number from 1 to 5.' })
})
