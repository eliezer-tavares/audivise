# ADR-016 — FFmpeg como subprocesso

Status: Aceito em 24 de dezembro de 2026.

## Contexto

O ADR-005 deixou aberta a forma de integração do FFmpeg: bindings compilados ou subprocesso.

## Decisão

FFmpeg como subprocesso externo, com binário declarado na distribuição. libx264 é GPL e o binário AGPL da 2.0 é compatível, com código correspondente oferecido. Falha do subprocesso vira anúncio pelo barramento (ADR-006), nunca silêncio.

## Consequências

Build mais simples, troca de versão do FFmpeg sem recompilar o núcleo, licença declarada. Custo: gerenciar processo e pipes com timestamps.
