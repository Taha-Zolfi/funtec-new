// Reproduce observed routing, including legacy redirects that precede Next.
// Run node scripts/check-contact.mjs http://127.0.0.1:3332 --edge against this server.
import { createServer, request } from 'node:http'

const upstream = Number(process.argv[2] || 3322)
const port = Number(process.argv[3] || 3332)
createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost')
  if (/^\/(en|fa|ar)\/contact$/.test(url.pathname)) {
    res.writeHead(308, { location: '/Contact' + url.search })
    res.end()
    return
  }
  const path = url.pathname === '/contact' ? '/fa/Contact' + url.search : req.url
  const headers = { host: req.headers.host, 'x-forwarded-proto': 'https', 'x-forwarded-host': req.headers.host }
  const next = request({ hostname: '127.0.0.1', port: upstream, path, headers }, response => {
    res.writeHead(response.statusCode, response.headers)
    response.pipe(res)
  })
  next.on('error', () => { res.writeHead(502); res.end() })
  next.end()
}).listen(port, '127.0.0.1')
