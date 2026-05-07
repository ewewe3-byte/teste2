import express from 'express'
import { fileURLToPath } from 'url'
import { dirname } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3000

// Middleware para logging de requisições
app.use((req, res, next) => {
  const timestamp = new Date().toLocaleString('pt-BR')
  console.log(`[${timestamp}] 📨 ${req.method} ${req.path}`)
  next()
})

// Servir arquivos estáticos
app.use(express.static(__dirname + '/public'))

// Rota raiz
app.get('/', (req, res) => {
  console.log(`[${new Date().toLocaleString('pt-BR')}] ✅ Homepage acessada`)
  res.sendFile(__dirname + '/public/index.html')
})

// API de teste para logs
app.get('/api/test', (req, res) => {
  const timestamp = new Date().toLocaleString('pt-BR')
  console.log(`[${timestamp}] 🧪 Endpoint /api/test chamado`)
  res.json({
    message: 'API funcionando!',
    timestamp,
    platform: 'Trapiche 🇧🇷',
  })
})

// Monitoramento de status
app.get('/api/status', (req, res) => {
  console.log(`[${new Date().toLocaleString('pt-BR')}] 📊 Status check`)
  const uptime = process.uptime()
  const memory = process.memoryUsage()
  res.json({
    status: 'ok',
    uptime: `${Math.floor(uptime / 60)} min ${Math.floor(uptime % 60)} seg`,
    memory: {
      heapUsed: `${Math.round(memory.heapUsed / 1024 / 1024)} MB`,
      heapTotal: `${Math.round(memory.heapTotal / 1024 / 1024)} MB`,
    },
  })
})

// Rota para logs
app.get('/api/logs', (req, res) => {
  console.log(`[${new Date().toLocaleString('pt-BR')}] 📋 Requisição de logs`)
  res.json({ message: 'Verifique o console/terminal do servidor' })
})

// Tratamento de erro 404
app.use((req, res) => {
  console.log(`[${new Date().toLocaleString('pt-BR')}] ⚠️ 404 - Rota não encontrada: ${req.path}`)
  res.status(404).json({ error: 'Não encontrado' })
})

// Tratamento de erros global
app.use((err, req, res, next) => {
  console.error(`[${new Date().toLocaleString('pt-BR')}] ❌ ERRO:`, err.message)
  res.status(500).json({ error: 'Erro interno do servidor' })
})

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚀 Trapiche Test App - Express.js
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Servidor iniciado com sucesso!
📍 Porta: ${PORT}
🌐 URL: http://localhost:${PORT}
⏰ Hora: ${new Date().toLocaleString('pt-BR')}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  `)
  console.log('📊 Status check disponível em: /api/status')
  console.log('🧪 Teste de API disponível em: /api/test')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
})

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n👋 Encerrando servidor...')
  process.exit(0)
})

process.on('SIGTERM', () => {
  console.log('\n👋 Servidor interrompido')
  process.exit(0)
})
