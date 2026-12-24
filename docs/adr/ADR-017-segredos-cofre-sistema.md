# ADR-017 — Segredos no cofre do sistema

Status: Aceito em 24 de dezembro de 2026.

## Contexto

Chave de transmissão e URL de streaming (2.1) não podem ir para o SQLite em texto puro (ADR-010).

## Decisão

Segredos só no cofre do sistema operacional: DPAPI no Windows, e equivalentes nas plataformas seguintes. SQLite guarda apenas referência, nunca o valor.

## Consequências

Vazamento do banco não vaza a chave. Custo: código por plataforma.
