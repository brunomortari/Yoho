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

## Mudanças em relação ao `dist/` publicado no claude.ai

- `index.html`: sem a moldura do claude.ai; tags de PWA no `<head>`; fontes locais em vez do
  Google Fonts; registro do service worker e o aviso "Saiu uma versão nova" no fim do `<body>`.
- `app.js`: fora do claude.ai (sem iframe) não espera 3 s pelo `window.claude`; a biblioteca
  usa o armazenamento do navegador direto.

## Atualizar com uma versão nova do projeto

1. No projeto (`C:\YoHo`), rode `npm run build`.
2. Copie `dist/app.js` e `dist/transcriber.js` para cá.
3. Se o `dist/index.html` mudou, aplique as mesmas mudanças de cima nele (ou peça ao Claude).
4. Em `sw.js`, mude `VERSION`. Quem já tem o app instalado vê "Atualizar" na próxima vez que abrir.

## Testar no computador

```
python3 -m http.server 8000
```

e abra http://localhost:8000 (o service worker só funciona em `localhost` ou em HTTPS).
