# Melhorias do AnaFitness

- **Técnico.** Reparei o lockfile de `sharp` e `tsx`, já declarados. Separei biblioteca, Consciência em Movimento, hub e cargas do arquivo principal. A regra de cardio recebe uma semana inicial, com a segunda semana do plano como padrão. Após a última semana completa, Hoje oferece consultar o plano ou registrar uma atividade avulsa.
- **Uso.** O menu Mais tem grupos e busca. Adicionei avisos, confirmação com foco, desfazer para exclusão de registros, teclados numéricos, rascunhos durante a navegação da sessão, estilos de toque, foco, tema escuro e movimento reduzido. A PWA avisa quando há um novo service worker em espera e recarrega após ação explícita.
- **Decisões.** Mantive a semana iniciada em 22/02 inteira, até 28/02. Ao cancelar um conflito de nuvem, preservo as duas cópias. Um envio só marca como sincronizado o conteúdo que efetivamente enviou. As chaves, a migração v1→v2 existente e a configuração opcional do Supabase foram preservadas. Dependências: nenhuma nas melhorias gerais; a leitura de foto da esteira adiciona `tesseract.js` e os dados em inglês do leitor.
- **Validação.** `npm ci`, typecheck, testes e build passaram localmente. Testei mudança de semana, dezembro, cardio, migração, backup, conflito e edição/reload/exportação/importação com registros fictícios. Capturei antes e depois em 360, 390 e 768 px. Chromium confirmou critérios de instalação e navegação offline após a primeira visita. CI valida em Node 22 e a configuração da Vercel usa Vite e `dist`.
- **Limites.** Não usei dados reais, projeto Supabase de produção nem instalação em telefone físico. A verificação visual por amostragem não é uma auditoria WCAG AA de todas as telas. O rascunho em edição sobrevive à recarga na mesma aba. Salve antes de fechar a aba.
- **Antes de atualizar.** Exporte um backup no aparelho que contém o histórico e confira o arquivo. Antes do merge, revise as verificações do PR e, se houver preview, valide no telefone. O plano, os registros e os links existentes permanecem no app.

## Corrida guiada por vídeo

> Adicione ao registro de corrida um link da aula e a leitura local da foto da esteira. Preencha somente métricas reconhecidas, permita a revisão e a entrada manual, preserve histórico e formato e nunca envie a imagem à nuvem.

O Tesseract.js é carregado sob demanda para funcionar em navegadores móveis que não oferecem leitura nativa de imagens. O leitor é baixado sob demanda do próprio endereço do app. O primeiro uso exige rede; depois, o leitor fica guardado no aparelho e funciona sem conexão. Só os valores revisados e o link são gravados nas observações do treino, no formato já usado pelo aplicativo. Fotos de painéis sem rótulos ou unidades claras podem exigir digitação.

Validação da corrida: typecheck, testes de interpretação e build passaram. No Chromium a 390 px, a foto fictícia preencheu cinco campos. Confirmei a gravação da duração e dos detalhes da aula no histórico.
