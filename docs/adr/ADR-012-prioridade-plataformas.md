# ADR-012: Prioridade de plataformas — Windows/NVDA → Linux/Orca → macOS/VoiceOver

- **Data:** 2026-11-07
- **Status:** Aceito
- **Decisor:** Eliezer Tavares de Oliveira
- **Etiquetas:** plataformas, acessibilidade, escopo

## Contexto

O público primário (usuários cegos de streaming no Brasil) usa majoritariamente
Windows + NVDA (o roteiro original listava JAWS/NVDA como alvo e o README do v0.1
limitava o suporte ao Windows). O Audivise 1.0, porém, já tem lançadores para
Windows/macOS/Linux/Android e o roteiro v0.4.3 planejava multiplataforma.

## Decisão

Ordem de prioridade fixa para a era 2.x/3.x:

1. **2.0.0–2.4.0 — Windows primeiro** (NVDA como leitor de referência, JAWS via
   scripts na 2.1.0). Captura via Windows Graphics Capture/DXGI, áudio via WASAPI,
   WebView2.
2. **2.5.0 — Linux + Orca** (PipeWire/PulseAudio, X11 e Wayland; Flatpak/AppImage).
3. **3.0.0 — macOS + VoiceOver** (ScreenCaptureKit, AVFoundation; pacote notarizado).
4. **Android/dashboard:** o painel de controle remoto (2.8.0) herda a PWA do 1.0 —
   sem porta nativa do estúdio para dispositivos móveis no horizonte 2.x.

Cada plataforma só é declarada estável quando a suíte de acessibilidade (axe-core +
manual com o leitor local) passa naquela plataforma.

## Consequências

- **Positivas:** foco onde os usuários estão; módulos de captura isolados por SO
  (trait `ScreenCapture`/`AudioCapture`) mantêm o núcleo multiplataforma desde a
  2.0.0 — evita reescrita na 2.5.0/3.0.0.
- **Negativas/limitações:** usuários Linux/macOS esperam até 2.5.0/3.0.0; comunicação
  transparente no versões.md e no README evita frustração.

## Alternativas consideradas

- **Três plataformas desde a 2.0.0:** triplicaria a matriz de testes de acessibilidade
  (cada leitor tem comportamento distinto) e atrasaria a paridade de gravação;
  rejeitado pelo foco definido com o autor.
- **Somente Windows para sempre:** desperdiça o trabalho multiplataforma já feito no
  1.0 e o roteiro v0.4.3; rejeitado.
