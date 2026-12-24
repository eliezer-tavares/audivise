# ADR-019 — Metas de teste por camada e cadência por marco

Status: Aceito em 24 de dezembro de 2026.

## Contexto

Meta única acima de 90 por cento é irreal para captura e codec dependentes de hardware. Cadência por calendário pressiona a regra de bloqueio por acessibilidade.

## Decisão

Metas por camada: lógica e anúncios com cobertura alta; captura com mocks e arquivos de referência; desempenho medido em 1080p a 30 quadros; checklist manual NVDA por release. Cadência por marco concluído, não por calendário. Regressão de acessibilidade continua bloqueando release.

## Consequências

Qualidade onde ela é mensurável, sem número de fachada.
