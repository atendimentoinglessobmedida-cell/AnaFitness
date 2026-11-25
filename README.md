# AnaFitness

Aplicativo Vite + TypeScript, com dados locais no navegador.

## Desenvolvimento

Use Node.js 22.12+ (ou versão LTS compatível com Vite 8).

```sh
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

A verificação TypeScript estrita ainda pode apontar erros legados; a correção completa está prevista na fase de modularização. O build Vite não substitui a verificação de tipos.

## Vercel

Framework Vite, comando `npm run build`, saída `dist`. Não requer variáveis APPDEPLOY.

## Dados

Chave localStorage: `fitness46-ana-tassi-v1`. Exporte um backup JSON no Perfil antes de atualizar ou importar dados. Backups locais não substituem cópias externas. Não limpe o armazenamento do navegador.
