# Vídeos Animados Cloud

Motor online para criação de vídeos animados. Código-fonte público; vídeos, credenciais e dados pessoais privados.

## Estado da implementação

A estrutura inicial está criada. O projeto ainda não provisiona serviços externos nem realiza renderização de MP4.

## Componentes

- `api/`: contrato de jobs e validação de aprovações.
- `renderer/`: ponto de entrada do renderizador cloud.
- `engines/2d/`: primeiro motor planejado.
- `engines/3d/`: etapa futura.
- `audio/`: pipeline de locução e mixagem.
- `.github/workflows/`: validação automatizada.

## Regras do produto

- Formato inicial vertical 9:16, 1080x1920, 30 fps.
- Aprovação humana do roteiro e do storyboard antes da renderização.
- Não publicar automaticamente em redes sociais nesta fase.
- Não ativar serviços pagos sem autorização explícita.

## Validação

GitHub Actions executa verificações de sintaxe e testes automaticamente em pushes e pull requests.

## Privacidade

Nunca armazene vídeos, mídias privadas, tokens, chaves, dados pessoais ou URLs assinadas neste repositório. Consulte [docs/SECURITY.md](docs/SECURITY.md).
