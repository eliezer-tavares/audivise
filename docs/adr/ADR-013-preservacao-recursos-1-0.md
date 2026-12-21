# ADR-013: Preservação integral dos recursos do Audivise 1.0 (Framing Assistido)

- **Data:** 2026-11-07
- **Status:** Aceito
- **Decisor:** Eliezer Tavares de Oliveira
- **Etiquetas:** legado, recursos, framing

## Contexto

O autor pediu que a 2.0.0 "mantenha todos os recursos já existentes". O Audivise 1.0
não é só um conjunto de recursos: é o produto que consagrou o projeto (enquadramento
facial guiado por voz para cegos, validado academicamente, com verificação formal).
Reimplementar tudo de uma vez seria arriscado e desnecessário.

## Decisão

- **Nenhum recurso do 1.0 é descontinuado.** O motor de decisão Rust→WASM do 1.0 é
  incorporado à crate `audivise-wasm` (mesmas regras e thresholds da versão
  acadêmica, testes herdados de `engine/tests/wasm_tests.rs`).
- O assistente de enquadramento vira a fonte/painel **"Framing Assistido"** do
  estúdio: um overlay da cena que orienta o posicionamento da webcam por voz e pode
  ser gravado junto com a produção (2.0.0).
- A interface do 1.0 continua disponível como modo "Audivise simples" (página única,
  alto contraste, PWA) dentro do estúdio — usuários que só querem o assistente não
  precisam aprender o estúdio completo.
- As provas formais em Lean 4 do 1.0 permanecem no repositório e são estendidas às
  automações de cena na 2.6.0 (Trocador Cognitivo).
- MediaPipe permanece com versão **fixada** (0.4.1646425229) até auditoria própria de
  atualização — mesma justificativa do 1.0 (evitar regressões).

## Consequências

- **Positivas:** continuidade para a base atual de usuários (incluindo leitores de
  tela já validados); valor acadêmico preservado; o estúdio nasce com um recurso
  diferenciador que o OBS não tem.
- **Negativas/limitações:** convivência entre modo simples e estúdio exige disciplina
  de código compartilhado (i18n e voz idênticos nos dois modos).

## Alternativas consideradas

- **Reescrever tudo no estúdio:** perde validação e confiança; rejeitado.
- **Manter projetos separados:** divide esforço e fragmenta a comunidade; rejeitado.
