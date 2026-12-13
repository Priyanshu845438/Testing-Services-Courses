const { createServer } = require('node:http')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const { bookTickets } = require('./booking.js')

const assets = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/booking.js': ['booking.js', 'text/javascript; charset=utf-8'],
}

function json(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  response.end(JSON.stringify(body))
}

const port = Number(process.env.PORT || 4173)

createServer((request, response) => {
  const url = new URL(request.url, 'http://127.0.0.1')

  if (request.method === 'GET' && url.pathname === '/api/booking-preview') {
    const raw = url.searchParams.get('quantity')
    const booking = bookTickets(raw === null || raw.trim() === '' ? NaN : Number(raw))
    return json(response, booking.ok ? 200 : 400, booking)
  }

  if (request.method === 'GET' && Object.hasOwn(assets, url.pathname)) {
    const [filename, contentType] = assets[url.pathname]
    response.writeHead(200, { 'Content-Type': contentType })
    return response.end(readFileSync(join(__dirname, filename)))
  }

  return json(response, 404, { message: 'Page not found.' })
}).listen(port, '127.0.0.1', () => {
  console.log(`Ticket Desk is ready at http://127.0.0.1:${port}`)
})
