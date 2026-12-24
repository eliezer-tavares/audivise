# ADR-021 — Nada é retirado: preservação integral e Lean 4 no CI

Status: Aceito em 24 de dezembro de 2026.

## Contexto

Reforço de Eliezer em 24 de dezembro de 2026: em hipótese alguma esquecer o já combinado nas decisões existentes. Podemos acrescentar recursos, jamais retirar. Principalmente as provas formais em Lean 4, preservadas e mantidas no CI.

## Decisão

Tudo o que os ADRs 001 a 020 e o roadmap já combinam permanece. Recursos novos só acrescentam. As provas formais em Lean 4 são preservadas, mantidas compilando no CI em toda versão, e estendidas quando novas regras de decisão entrarem, nunca removidas ou afrouxadas. O mesmo vale para enquadramento, 27 idiomas da linha 1.x, privacidade local, testes de privacidade e auditoria de acessibilidade.

## Consequências

A 2.0 nasce somando sobre a 1.1.0, sem regressão de recurso, de prova ou de acessibilidade.
