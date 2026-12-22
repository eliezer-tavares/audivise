# ADR-007: Legado Python do Eliezer Studio v0.1 congelado, sem Rust/WASM

- **Data:** 2026-11-07
- **Status:** Aceito
- **Decisor:** Eliezer Tavares de Oliveira
- **Etiquetas:** legado, python, referência

## Contexto

O autor forneceu o roteiro em Python do "Eliezer Studio v0.1" (app PyQt5, suíte de
testes, CI e README) e pediu duas coisas aparentemente opostas: que o Rust/WASM
esteja sempre presente na nova versão, e que o roteiro Python seja mantido
("mantenha sem rust wasn" — ou seja, o código Python permanece **sem** Rust/WASM).

## Decisão

- O código Python v0.1 é preservado **congelado** em
  `legacy/eliezer-studio-v0.1/` (app, testes, CI, README e roteiro futuro original),
  **100% em Python, sem Rust e sem WASM**, exatamente como o autor escreveu.
- Ele **não recebe novas funcionalidades** e não entra no build do estúdio 2.x.
- Seu papel é de **especificação executável de referência**: comportamentos como a
  separação de dispositivos de áudio (não capturar a voz do NVDA), os comandos de voz
  pt-BR, os atalhos e as mensagens de status servem de contratos que a
  reimplementação em Rust deve respeitar (incluindo textos das mensagens, quando
  aplicável).
- A suíte pytest do legado orienta a porta dos testes para Rust/Vitest/Playwright
  (mesma meta de cobertura > 90%).

## Consequências

- **Positivas:** histórico preservado e honrado; fonte de verdade para migração;
  contribuidores novos podem comparar implementações; nada do esforço original se
  perde.
- **Negativas/limitações:** código duplicado até o fim da migração — mitigado porque
  o legado é imutável (sem custo de manutenção, só leitura).

## Alternativas consideradas

- **Traduzir o Python para Rust 1:1 desde o dia 1:** arriscado antes de fixar os
  contratos; o congelamento + migração por versão (2.0.0 → 2.1.0 → …) é mais seguro.
- **Manter o Python vivo em paralelo:** duplicaria manutenção e dividiria o foco;
  rejeitado.
