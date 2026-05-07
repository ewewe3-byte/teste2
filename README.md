# Trapiche Test App 🚀

Aplicação Express.js simples que roda **nativa** na plataforma **Trapiche** com **logs nativos no runtime**.

## Características

✅ **Express.js** - Servidor HTTP leve e rápido
✅ **Nativo na Trapiche** - Sem necessidade de Dockerfile
✅ **Logs Nativos** - Aparecem no terminal de execução da Trapiche
✅ **Monitoramento** - APIs para status e health check
✅ **Interface Web** - Painel para interagir com o servidor

## O que é Trapiche?

Trapiche é uma plataforma de deploy otimizada para o Brasil com:
- Deploy automático via GitHub
- Suporte nativo para Node.js com servidor
- Domínios personalizados com SSL automático
- Infraestrutura 100% brasileira (baixa latência)

[Saiba mais →](https://trapiche.cloud/docs/quickstart)

## Como Rodar Localmente

### Pré-requisitos
- Node.js 16+ instalado
- npm ou yarn

### Instalação e Execução

```bash
# Instalar dependências
npm install

# Iniciar servidor em modo desenvolvimento (com hot reload)
npm run dev

# Acessar em http://localhost:3000
```

### Build e Execução para Produção

```bash
npm run build
npm start
```

## Logs Nativos no Runtime

Esta aplicação gera logs que aparecem **no terminal de execução da Trapiche**:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚀 Trapiche Test App - Express.js
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Servidor iniciado com sucesso!
📍 Porta: 3000
🌐 URL: http://localhost:3000
⏰ Hora: 07/05/2026 14:30:45
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📨 GET /
🧪 Endpoint /api/test chamado
📊 Status check
```

## Deploy na Trapiche

### Passo 1: Prepare o Repositório

1. Inicialize um repositório Git
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Faça push para o GitHub
```bash
git remote add origin https://github.com/seu-usuario/seu-repositorio.git
git push -u origin main
```

### Passo 2: Deploy

1. Acesse [dashboard.trapiche.cloud](https://dashboard.trapiche.cloud/login)
2. Faça login com sua conta GitHub
3. Clique em "Novo Deploy"
4. Selecione seu repositório
5. Clique em "Deploy"

**Pronto!** Seu app estará disponível em `https://seu-projeto-xyz123.ssr.trapiche.cloud`

A Trapiche detectará automaticamente que é um projeto Node.js com script `start` e fará o deploy.

## Endpoints da API

### GET /
Retorna a página HTML da aplicação

### GET /api/test
Teste simples que retorna informações da API

**Resposta:**
```json
{
  "message": "API funcionando!",
  "timestamp": "07/05/2026 14:30:45",
  "platform": "Trapiche 🇧🇷"
}
```

### GET /api/status
Retorna status de saúde e informações do servidor

**Resposta:**
```json
{
  "status": "ok",
  "uptime": "5 min 23 seg",
  "memory": {
    "heapUsed": "25 MB",
    "heapTotal": "64 MB"
  }
}
```

### GET /api/logs
Endpoint para monitoramento (informativo)

## Estrutura do Projeto

```
.
├── server.js              # Servidor Express.js
├── public/
│   └── index.html        # Interface web
├── package.json          # Dependências e scripts
├── package-lock.json     # Lock file
├── .gitignore           # Arquivos ignorados pelo Git
└── README.md            # Este arquivo
```

## Tecnologias Utilizadas

- [Express.js](https://expressjs.com/) - Framework web
- [Node.js](https://nodejs.org/) - Runtime JavaScript
- [Trapiche](https://trapiche.cloud) - Plataforma de deploy

## Scripts Disponíveis

- `npm run dev` - Inicia servidor em modo desenvolvimento com hot reload
- `npm run build` - Prepara para produção (neste caso é apenas simbólico)
- `npm start` - Inicia servidor de produção

## Como Funciona

1. **Servidor Express** escuta na porta definida por `process.env.PORT` (ou 3000 localmente)
2. **Logs nativos** são escritos no console via `console.log()`, `console.warn()` e `console.error()`
3. **Trapiche detecta** automaticamente que é um Node.js com script `start` no package.json
4. **Deploy automático** acontece a cada push no GitHub

## Deploy Automático

Após o primeiro deploy na Trapiche, qualquer push no GitHub acionará um novo deploy automaticamente.

Para fazer redeploy manual:
1. Acesse seu deploy na Trapiche
2. Clique em "Redeploy"

## Visualizando Logs na Trapiche

Após fazer deploy, você verá os logs em:
1. **Dashboard Trapiche** → Seu deploy → "Logs de Runtime"
2. **Ou via terminal/logs de execução** quando o servidor está rodando

## Suporte

- 📧 Email: [suporte@trapiche.cloud](mailto:suporte@trapiche.cloud)
- 💬 Discord: [discord.gg/trapiche](https://discord.gg/x4ApHSqS)

## Licença

MIT

---

**Feito com ❤️ para a Trapiche 🇧🇷**
