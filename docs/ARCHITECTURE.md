# Arquitetura

1. Briefing e roteiro.
2. Aprovação humana do roteiro.
3. Storyboard por cena.
4. Aprovação humana do storyboard.
5. API autenticada cria job com ID opaco.
6. GitHub Actions executa render em runner hospedado.
7. MP4 é enviado a armazenamento privado.
8. Usuário recebe status e link temporário.

## Fases
- 9:16, 1080x1920, 30 fps.
- Motor 2D primeiro; 3D posteriormente.
- Sem publicação automática em redes nesta fase.
- Sem provisionar serviços pagos automaticamente.

## Limites
Camadas gratuitas têm cotas e não representam processamento ilimitado. Validar custos, armazenamento, tráfego, duração e retenção antes de ativar serviços.