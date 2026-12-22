# Arquitetura do Audivise 2.x

> Documento vivo. Toda decisão registrada aqui tem um ADR correspondente em
> [`adr/`](adr/README.md). Roadmap e status por versão: [`../versões.md`](versoes.md).

## Visão geral

O Audivise 2.x ("Audivise Studio") é um estúdio de **gravação, edição e transmissão**
concorrente do OBS Studio, cujo diferencial é a acessibilidade extrema para usuários
cegos — o autor é totalmente cego e o produto nasce de uso real com leitores de tela.
Duas exigências moldam tudo:

1. **Rust + WASM sempre presentes** ([ADR-002](adr/ADR-002-nucleo-rust-nativo.md),
   [ADR-003](adr/ADR-003-wasm-sempre-presente.md));
2. **Acessibilidade arquitetural**, não cosmética
   ([ADR-006](adr/ADR-006-acessibilidade-arquitetural.md)).

```
┌──────────────────────────────────────────────────────────────────────┐
│  ui/  Frontend web estático (HTML/CSS/JS, sem build obrigatório)     │
│  • Cenas e fontes  • Mixer  • Editor  • Configurações                │
│  • aria-live em todo estado • alto contraste • atalhos do v0.1       │
└───────────────▲──────────────────────────────┬───────────────────────┘
                │ eventos (anúncios, estado)    │ comandos (invoke)
┌───────────────┴───────────────────────────────▼───────────────────────┐
│  src-tauri/  Shell Tauri 2 (Windows 2.x, Linux 2.5, macOS 3.0)       │
│  • Janela/WebView2 • atalhos globais • bandeja • instaladores        │
└───────────────▲──────────────────────────────┬───────────────────────┘
                │                              │
┌───────────────┴──────────────────────────────▼───────────────────────┐
│  core/crates/audivise-core  — NÚCLEO RUST NATIVO                     │
│  ┌────────────┐ ┌────────────┐ ┌───────────────┐ ┌────────────────┐  │
│  │ Captura    │ │ Composição │ │ Saída         │ │ Acessibilidade │  │
│  │ (tela,     │ │ (Projeto→  │ │ (Encoder trait│ │ (Announcement- │  │
│  │ webcam,    │ │ Cenas→     │ │ →FFmpeg;      │ │ Bus; TTS       │  │
│  │ WASAPI)    │ │ Fontes)    │ │ MP4/RTMP/WebM)│ │ opcional)      │  │
│  └────────────┘ └────────────┘ └───────────────┘ └────────────────┘  │
│  ┌──────────────────┐ ┌───────────────────────┐ ┌─────────────────┐  │
│  │ Automação        │ │ Persistência          │ │ Voz             │  │
│  │ (Trocador Cogni- │ │ (SQLite + perfis      │ │ (Transcriber:   │  │
│  │ tivo 2.6)        │ │ .audivise)            │ │ online→Whisper) │  │
│  └──────────────────┘ └───────────────────────┘ └─────────────────┘  │
└───────────────┬──────────────────────────────┬───────────────────────┘
                │ mesma lógica                  │ sandbox de plugins
┌───────────────▼───────────────────────────────▼───────────────────────┐
│  core/crates/audivise-wasm → engine/pkg  — PACOTE WASM (todo release)│
│  • motor de decisão do 1.0 (Framing Assistido, thresholds idênticos) │
│  • serialização de estado p/ dashboard remoto (2.8) • plugins (2.4)  │
└──────────────────────────────────────────────────────────────────────┘
```

## Componentes e responsabilidades

### 1. Núcleo Rust (`core/crates/audivise-core`)

Biblioteca multiplataforma, sem UI. Módulos planejados na 2.0.0:

| Módulo | Responsabilidade | Herança |
| --- | --- | --- |
| `scene` | Projeto → Cenas → Fontes; eventos imutáveis ([ADR-008](adr/ADR-008-modelo-cenas-fontes.md)) | `SceneManager` do v0.1 |
| `capture` | Traits `ScreenCapture`/`AudioCapture` por SO; FPS alvo ([ADR-012](adr/ADR-012-prioridade-plataformas.md)) | `CaptureManager` do v0.1 (mss/pyaudio) |
| `encode` | Trait `Encoder`; implementação FFmpeg ([ADR-005](adr/ADR-005-motor-ffmpeg.md)); MP4/H.264+AAC na 2.0.0 | `StreamEngine` do v0.1 |
| `a11y` | `AnnouncementBus` — Ação ⇒ Anúncio ([ADR-006](adr/ADR-006-acessibilidade-arquitetural.md)) | `speak()` + status bar do v0.1 |
| `voice` | Trait `Transcriber`; gramática pt-BR herdada ([ADR-009](adr/ADR-009-controle-por-voz.md)) | `VoiceControlThread` do v0.1 |
| `storage` | SQLite + perfis `.audivise` ([ADR-010](adr/ADR-010-persistencia-sqlite.md)) | `ConfigManager` do v0.1 |

Regras de engenharia: erros tipados (`thiserror`), `unsafe` confinado às bordas de
captura/codec, testes unitários para toda lógica (meta > 90% herdada do v0.1),
nenhuma decisão de produto fora de ADR.

### 2. Pacote WASM (`core/crates/audivise-wasm` → `engine/pkg`)

Fachada `wasm-bindgen` publicada em **todo release**. Conteúdo da 2.0.0: versão,
serialização de estado de cenas, thresholds de enquadramento do 1.0 (mesmos valores
acadêmicos) e utilidades puras (ex.: cálculo de volume médio para o futuro Trocador
Cognitivo). Na 2.4.0 passa a hospedar plugins sandbox; na 2.8.0 alimenta o dashboard
remoto no navegador. O CI falha se `wasm-pack build` não produzir `engine/pkg`.

### 3. Shell Tauri 2 (`src-tauri/`)

Janela, WebView2, atalhos globais (F9/F10/F11, Ctrl+N, Ctrl+Shift+F, Ctrl+Shift+A —
mesmas teclas do v0.1), ícone de bandeja com menu textual, instalador Windows (2.0.0).
Comandos `invoke` tipados espelham as operações do núcleo; eventos do núcleo chegam à
UI pelo canal de eventos do Tauri e são publicados nas regiões `aria-live`.

### 4. Frontend (`ui/`)

HTML/CSS/JS estáticos, sem passo de build (filosofia "sem dependências" do 1.0).
Estrutura de painéis herdada do v0.1: **Cenas** (esquerda), **Pré-visualização e
controles** (centro), **Mixer** (direita), **Barra de status** (rodapé). Tudo com
ARIA equivalente aos `AccessibleName`/`AccessibleDescription` do PyQt5. Detalhado em
[ACESSIBILIDADE.md](ACESSIBILIDADE.md).

### 5. Legado (`legacy/eliezer-studio-v0.1/`)

Implementação Python de referência, congelada **sem Rust/WASM** ([ADR-007](adr/ADR-007-legado-python-sem-wasm.md)).
Não compila no build; serve como especificação de comportamento e fonte dos
contratos (mensagens, atalhos, comandos de voz, fluxos de teste).

## Fluxos principais (2.0.0)

**Gravação:** `ScreenCapture`/`AudioCapture` produzem quadros/áudio com timestamps →
composição da cena ativa → `Encoder` (FFmpeg, MP4/H.264+AAC) → arquivo na biblioteca
→ `AnnouncementBus` ("Gravação iniciada/parada"). Fila com contrapressão (herdada das
`queue.Queue(maxsize=100)` do v0.1, agora canais com backpressure explícito).

**Transmissão (2.1.0):** mesmo pipeline; `Encoder` adiciona um sink RTMP/FLV; saúde
da conexão anunciada ("bitrate 4500 kbps, queda detectada").

**Voz:** microfone dedicado → `Transcriber` → comando normalizado → verificação na
gramática → execução → anúncio de confirmação. Nunca usa o dispositivo de captura da
produção (lição do v0.1: separar o áudio do leitor de tela da gravação).

## Privacidade e modo offline

Herança do 1.0: **sem rede por padrão**. Reconhecimento de voz online é opt-in com
diálogo explicativo (2.0.0) e substituído por Whisper local na 2.6.0. O dashboard
remoto (2.8.0) roda na rede local, pareamento explícito, sem nuvem. Nenhum
telemetria; logs locais, apagáveis pela UI.

## Testes e CI

- **Rust:** `cargo test` (unit + integração, mocks de captura como no v0.1);
- **WASM:** `wasm-pack build` + testes de `engine/tests/wasm_tests.rs` herdados;
- **UI:** Vitest (lógica) + Playwright (E2E e a11y, com axe-core em cada estado —
  prática do 1.0); NVDA manual no Windows a cada release (checklist do CHANGELOG);
- **CI (GitHub Actions):** lint (`clippy`, `eslint`), testes, builds WASM e Tauri
  (Windows na 2.0.0), cobertura publicada. Workflow em `.github/workflows/ci.yml`.

## Decisões abertas (para futuros ADRs)

- Formato exato de plugins WASM (ABI, capacidades) — ADR na 2.4.0;
- Escolha final dos bindings FFmpeg (compilado vs subprocess) após benchmark na 2.0.0;
- Modelo de atualização do MediaPipe (auditado, talvez migrar para tasks-vision);
- Backend de síntese de voz por plataforma (SAPI/OneCore no Windows) — ADR na 2.1.0.
