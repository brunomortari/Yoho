# YoHo! (PWA)

Versão instalável (PWA) do YoHo!, o app de notas caindo para sanfona e teclado.
Funciona no celular e no computador, abre sem internet depois da primeira visita
e pode ser instalado na tela inicial.

## O que tem aqui

| Arquivo                | Para que serve                                                     |
| ---------------------- | ------------------------------------------------------------------ |
| `index.html`           | o app (vindo do `dist/` do projeto), com as tags de PWA            |
| `app.js`               | o app (vindo do `dist/`)                                           |
| `transcriber.js`       | o transcritor Basic Pitch, com o modelo embutido (vindo do `dist/`) |
| `manifest.webmanifest` | nome, ícones e cores do app instalado                              |
| `sw.js`                | service worker: guarda o app no aparelho para funcionar offline    |
| `icons/`               | ícones (normal, "maskable" para Android e o do iPhone)             |
| `fonts/`               | Baloo 2, Nunito Sans e Pirata One (SIL OFL), servidas pelo app     |

## Versão v15 (5/12/2026)

A v14 publicada no claude.ai, mais o que ficou no notebook sem publicar, recuperado do histórico das sessões
do Claude Code:

- **Me escute** (Treino): o YoHo! ouve pelo microfone a lição tocada e mostra nota certa, adiantada, atrasada,
  trocada ou que faltou, a nota de cada mão, dicas e os compassos para praticar. Com 80% ou mais, conta como
  "Consegui!". Código: `src/training/assess.js`, `recorder.js` e `listen.js` (dentro do `app.js`), mais as
  mudanças no `main.js`, `view.js`, `progress.js`, `index.html` e no transcritor (uma análise por vez).
- **Correção do "piscando"** ao arrastar um arquivo para o palco ou para a biblioteca.

Como o `src/` completo está só no notebook (`C:\YoHo\sanfona-e-teclado`), essas mudanças foram aplicadas no
`app.js` compilado da v14. Quando voltar ao notebook, faça o commit do que está lá e gere o `dist/` de novo:
o resultado deve ser equivalente a este.

## Mudanças em relação ao `dist/` publicado no claude.ai

- `index.html`: sem a moldura do claude.ai; tags de PWA no `<head>`; fontes locais em vez do
  Google Fonts; registro do service worker e o aviso "Saiu uma versão nova" no fim do `<body>`.
- `app.js`: fora do claude.ai (sem iframe) não espera 3 s pelo `window.claude`; a biblioteca
  usa o armazenamento do navegador direto.

## Atualizar com uma versão nova do projeto

1. No projeto (`C:\YoHo`), rode `npm run build`.
2. Copie `dist/app.js` e `dist/transcriber.js` para cá e aplique de novo a mudança do `app.js` descrita acima.
3. Se o `dist/index.html` mudou, aplique as mesmas mudanças de cima nele (ou peça ao Claude).
4. Em `sw.js`, mude `VERSION`. Quem já tem o app instalado vê "Atualizar" na próxima vez que abrir.

## Testar no computador

```
python3 -m http.server 8000
```

e abra http://localhost:8000 (o service worker só funciona em `localhost` ou em HTTPS).
