const http = require('http')

const server = http.createServer((req, res) => {
  // 1. Устанавливаем заголовки
  res.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Server-Name': 'Node.js',
    'X-Project': 'Cloudflare-Tunnel',
    'X-Student': 'Olesya',
  })

  // 2. Пишем тело ответа
  if (req.url === '/ru') {
    res.write('Да\n')
  } else {
    res.write('Ok\n')
  }

  // 3. Завершаем ответ
  res.end()
})

// 🔄 Replit назначает порт через переменную окружения PORT
// Если запускаем локально — используем 4321
const PORT = process.env.PORT || 4321

server.listen(PORT, () => {
  console.log(`✅ Server running: http://localhost:${PORT}`)
})
