# Vídeos Animados Cloud

Motor online para criação de vídeos animados. Código-fonte público; vídeos, credenciais e dados pessoais privados.

## Estado atual

- Estrutura da aplicação e contrato de aprovação implementados.
- Primeiro template 2D em Remotion criado.
- GitHub Actions valida o código e executa um render MP4 de teste em runner temporário.
- O MP4 de teste é apagado no fim do workflow; nenhum vídeo privado é publicado no repositório.

## Componentes

- `api/`: contrato de jobs e validação de aprovações.
- `renderer/`: composição e renderização Remotion.
- `engines/2d/`: primeiro motor 2D.
- `engines/3d/`: etapa futura.
- `audio/`: pipeline de locução e mixagem.
- `.github/workflows/`: validação automatizada e render de smoke test.

## Formato inicial

Vertical 9:16, 1080x1920, 30 fps, MP4 H.264. Roteiro e storyboard precisam de aprovação humana antes de qualquer renderização de conteúdo final.

## Privacidade

Nunca armazene vídeos, mídias privadas, tokens, chaves, dados pessoais ou URLs assinadas neste repositório. Consulte [docs/SECURITY.md](docs/SECURITY.md).
