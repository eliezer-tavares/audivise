# ADRs — Registros de Decisões de Arquitetura

Cada ADR documenta uma decisão de arquitetura do Audivise em formato MADR
simplificado (Contexto → Decisão → Consequências → Alternativas). A partir da
2.0.0, **nenhuma mudança arquitetural entra no código sem um ADR correspondente**
(ver [ADR-011](ADR-011-versionamento-semver.md)).

| ADR | Decisão | Status |
| --- | --- | --- |
| [ADR-001](ADR-001-licenca-agpl.md) | Licença AGPL-3.0-or-later a partir da 2.0.0 | Aceito |
| [ADR-002](ADR-002-nucleo-rust-nativo.md) | Núcleo de mídia em Rust nativo | Aceito |
| [ADR-003](ADR-003-wasm-sempre-presente.md) | WASM sempre presente (pacote, plugins, dashboard) | Aceito |
| [ADR-004](ADR-004-interface-tauri-2.md) | Interface desktop com Tauri 2 | Aceito |
| [ADR-005](ADR-005-motor-ffmpeg.md) | FFmpeg como motor de encoding/streaming | Aceito |
| [ADR-006](ADR-006-acessibilidade-arquitetural.md) | Acessibilidade arquitetural (barramento de anúncios) | Aceito |
| [ADR-007](ADR-007-legado-python-sem-wasm.md) | Legado Python v0.1 congelado, sem Rust/WASM | Aceito |
| [ADR-008](ADR-008-modelo-cenas-fontes.md) | Modelo Projeto → Cenas → Fontes (paridade OBS) | Aceito |
| [ADR-009](ADR-009-controle-por-voz.md) | Controle por voz: fase online pt-BR → fase offline Whisper | Aceito |
| [ADR-010](ADR-010-persistencia-sqlite.md) | SQLite herdado + perfis `.audivise` exportáveis | Aceito |
| [ADR-011](ADR-011-versionamento-semver.md) | SemVer e cadência do roadmap 2.0→3.x | Aceito |
| [ADR-012](ADR-012-prioridade-plataformas.md) | Windows/NVDA → Linux/Orca → macOS/VoiceOver | Aceito |
| [ADR-013](ADR-013-preservacao-recursos-1-0.md) | Preservação integral dos recursos do 1.0 | Aceito |
| [ADR-014](ADR-014-distribuicao-1-1-pages-pwa.md) | Distribuição da linha 1.x: versão intermediária 1.1.0 via GitHub Pages e PWA instalável | Aceito |

| [ADR-015](ADR-015-idiomas-escalonados.md) | Idiomas escalonados: sete na 2.0, 27 na 2.9 | Aceito |
| [ADR-016](ADR-016-ffmpeg-subprocesso.md) | FFmpeg como subprocesso | Aceito |
| [ADR-017](ADR-017-segredos-cofre-sistema.md) | Segredos no cofre do sistema | Aceito |
| [ADR-018](ADR-018-distribuicao-assinatura.md) | Distribuição, assinatura e atualização | Aceito |
| [ADR-019](ADR-019-testes-por-camada-cadencia-marco.md) | Testes por camada e cadência por marco | Aceito |
| [ADR-020](ADR-020-marcos-2-0-roadmap-3-0.md) | Marcos da 2.0 e roadmap até a 3.0 | Aceito |
| [ADR-021](ADR-021-nada-e-retirado-lean4.md) | Nada é retirado: preservação integral e Lean 4 no CI | Aceito |
| [ADR-022](ADR-022-captura-windows-sem-nvda.md) | Captura nativa Windows sem a voz do NVDA | Aceito |
| [ADR-023](ADR-023-interface-tauri-prova-nvda.md) | Interface Tauri e prova com NVDA em hardware Windows | Aceito |

**Como propor uma nova decisão:** abra um issue com o rascunho do ADR (numeração
seguinte), discuta com o mantenedor e, aceito, o ADR entra aqui e o `versões.md` é
atualizado se afetar o roadmap.
