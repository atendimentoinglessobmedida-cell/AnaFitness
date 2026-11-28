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


## Publicação

O GitHub Actions publica `dist` no GitHub Pages após validar tipos, testes e build na branch `main`. Em Settings → Pages, selecione GitHub Actions como origem. Para trazer dados do endereço anterior, recupere pela nuvem já configurada ou transfira um backup pelo aplicativo e confira o histórico antes de remover o app antigo.

## Dados

Chave localStorage: `fitness46-ana-tassi-v1`. Exporte um backup JSON no Perfil antes de atualizar ou importar dados. Backups locais não substituem cópias externas. Não limpe o armazenamento do navegador.

## Nuvem opcional (sem login)
1. Crie um projeto no Supabase e execute `docs/nuvem-supabase.sql` no SQL Editor.
2. No GitHub (Settings → Secrets and variables → Actions → Variables), crie `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` (chave anon/publishable) e publique de novo.
3. No app: Perfil → Nuvem → Ativar. Para outro aparelho, use o mesmo código em "Já tenho um código".
Sem essas variáveis, a seção não aparece e o app funciona só localmente.
