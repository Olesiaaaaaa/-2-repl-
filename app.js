const http = require('http')

const PORT = process.env.PORT || 4321
const HOST = '0.0.0.0'

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Server-Name': 'Node.js',
    'X-Project': 'Cloudflare-Tunnel',
    'X-Student': 'Olesya',
  })

  if (req.url === '/ru') {
    res.write('Да\n')
  } else {
    res.write('Ok\n')
  }
  res.end()
})

server.listen(PORT, HOST, () => {
  console.log(`✅ Server running: http://${HOST}:${PORT}`)
  // Для отладки:
  console.log(
    `🔗 Replit URL: https://${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.replit.dev`,
  )
})
