# Renderizador

O primeiro template está registrado como `AnimatedVideo` em `src/Root.jsx`.

## Render local opcional

```bash
npm install
npx remotion browser ensure
npm run render:smoke
```

O comando de smoke test renderiza um trecho de 3 segundos em escala reduzida para validar o pipeline. O workflow executa o mesmo teste em runner hospedado e apaga o MP4 temporário ao final.

A composição final usa 1080x1920, 30 fps e pode receber título, subtítulo, chamada e texto de rodapé. A etapa seguinte conectará um job aprovado ao renderizador e enviará o MP4 a armazenamento privado.
