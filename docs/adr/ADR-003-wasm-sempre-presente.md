# ADR-003: WASM sempre presente em toda a linha 2.x/3.x

- **Data:** 2026-11-07
- **Status:** Aceito
- **Decisor:** Eliezer Tavares de Oliveira
- **Etiquetas:** wasm, plugins, web, requisito do autor

## Contexto

Requisito explícito do autor: **"quero ainda que o Rust WASM sempre esteja presente"**.
O Audivise 1.0 já compila seu motor de decisão para WASM (`engine/pkg`) e roda na
WebView; o estúdio 2.x também tem necessidades reais de sandbox e de código
compartilhado com o navegador.

## Decisão

1. **Todo release a partir da 2.0.0 publica o pacote WASM** `engine/pkg`
   (`audivise_wasm_bg.wasm` + glue JS) gerado por `wasm-pack` a partir da crate
   `audivise-wasm`. O CI bloqueia o release se o pacote não compilar.
2. **Sistema de plugins baseado em WASM** (2.4.0): plugins compilam Rust/JS → WASM e
   rodam em sandbox sem acesso a disco/rede sem permissão explícita; o mesmo tempo de
   execução (`wasmtime`/`wasmi`) alimenta plugins do desktop e do dashboard web.
3. **Dashboard remoto (2.8.0)** reutiliza o mesmo pacote WASM para lógica de estado
   no navegador (celular/tablet como painel de controle do estúdio).
4. Módulos puramente matemáticos (análise de volume do Trocador Cognitivo, thresholds
   de decisão herdados do 1.0) ficam em Rust comum e são expostos tanto nativamente
   quanto via WASM — uma única implementação, dois alvos.

O que o WASM **não** faz: captura de tela/câmera (APIs nativas do sistema) e encoding
(FFmpeg nativo) — o WASM não substitui o núcleo nativo, ele o complementa.

## Consequências

- **Positivas:** isolamento seguro de plugins de terceiros (requisito de auditoria
  para acessibilidade de plugins); uma lógica só, rodando no desktop e na web;
  continuidade direta com o Audivise 1.0; ferramental maduro (`wasm-bindgen`,
  `wasm-pack`).
- **Negativas/limitações:** builds extras no CI; chamadas JS↔WASM têm custo de
  serialização — fica restrito a lógica de decisão/estado, nunca ao fluxo de quadros
  de vídeo em tempo real.

## Alternativas consideradas

- **Plugins em DLL/SO dinâmicas:** mais poderosos, mas sem sandbox (risco de código
  arbitrário) e não reutilizáveis no navegador; rejeitado.
- **Sem WASM no desktop (só no web):** violaria o requisito do autor e desperdiçaria
  a vantagem de compartilhar código com o dashboard.
- **JS puro para plugins:** sem tipagem forte nem performance; difícil auditar.
