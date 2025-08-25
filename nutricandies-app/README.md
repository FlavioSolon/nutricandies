# NUTRICANDIES

## Setup

Make sure to install the dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm run build

# yarn
yarn build

# bun
bun run build
```

## Inicia o server node

```bash
node .output/server/index.mjs
```

## Inicia o server node com o NGINX

```bash
node .output/server/index.mjs --nginx
```

## Deploy Easypanel

#### Deployment Script
```bash
cd /code
git pull origin "main"
yarn nuxt build
supervisorctl restart nodejs-server
```

### Processes
- Name
```bash
nodejs-server
```
- Command
```bash
node .output/server/index.mjs
```
- Directory
```bash
/code
```

### Domains
- Host
```bash
www.educacoes.com.br
```
- Port
```bash
3000
```
