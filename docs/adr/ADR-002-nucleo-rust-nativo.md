# ADR-002: Núcleo de mídia em Rust nativo

- **Data:** 2026-11-07
- **Status:** Aceito
- **Decisor:** Eliezer Tavares de Oliveira
- **Etiquetas:** linguagem, núcleo, performance

## Contexto

O Eliezer Studio v0.1 (Python) provou o comportamento desejado, mas depende de GIL,
threads interpretadas e subprocessos FFmpeg, com limites de performance para captura
60 fps, composição em tempo real e encoding por GPU. O Audivise 1.0 já usa Rust no
motor de decisão (compilado para WASM). O objetivo 2.x é concorrer com o OBS Studio,
que tem núcleo em C.

## Decisão

O **núcleo de mídia** (captura, composição de cenas, mixing de áudio, encoding,
streaming, sistema de arquivos de gravações, automações) é escrito em **Rust nativo**,
organizado no workspace `core/`:

- `crates/audivise-core` — biblioteca multiplataforma, sem dependências de UI;
- `crates/audivise-wasm` — fachada `wasm-bindgen` (ver ADR-003);
- `src-tauri/` — shell de aplicação Tauri que invoca o núcleo (ver ADR-004).

Diretrizes: `unsafe` só nas bordas de captura (auditado em CI); erros tipados com
`thiserror`; toda ação visível emite um evento de anúncio (ver ADR-006); testes
unitários obrigatórios para manter a meta de cobertura > 90% herdada do v0.1.

## Consequências

- **Positivas:** performance e uso de memória de nível C; ausência de GIL; memória
  segura — crítico para um produto de longa duração gravando por horas; talento
  Rust/WASM já presente no projeto desde o 1.0; binário único por plataforma.
- **Negativas/limitações:** ciclos de compilação mais longos; curva de aprendizado
  para contribuidores Python da origem do projeto; mitigações: módulos bem
  documentados, exemplos e migração gradual (o legado Python permanece como
  especificação de comportamento).

## Alternativas consideradas

- **Evoluir o Python v0.1:** limites de GIL/performance para 60 fps e multicâmera; o
  próprio roteiro original já planejava reescrita de partes críticas.
- **C/C++ como o OBS:** sem segurança de memória; histórico de CVEs em parsers de
  mídia; Rust atinge o mesmo desempenho com garantias maiores.
- **Go:** coletor de lixo e runtime próprios complicam WASM pequeno e latência estável.
