# Motor 2D — primeira versão

O motor usa Remotion/React para compor vídeos verticais animados em 1080x1920, 30 fps e MP4 H.264.

## Primeiro template

A composição `AnimatedVideo` demonstra:
- Fundo azul-marinho com elementos geométricos animados.
- Entrada animada de título e subtítulo.
- Linha de progresso.
- Texto configurável por propriedades da composição.

## Renderização de validação

O workflow instala as dependências, prepara Chromium, renderiza um trecho de teste em resolução reduzida no runner e verifica que o MP4 foi criado. O arquivo fica apenas no armazenamento temporário do runner e é apagado ao final; não é publicado no repositório.

## Próxima integração

Para entregar MP4s ao usuário, conectar armazenamento privado (por exemplo, R2) com credenciais em Secrets. Não usar artifacts públicos nem commits para guardar vídeos privados.
