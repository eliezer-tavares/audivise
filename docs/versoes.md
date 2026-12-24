# Audivise — versões.md

**Projeto:** Audivise (sucessor e evolução do Audivise 1.0 / Eliezer Studio)
**Criador:** Eliezer Tavares de Oliveira
**Website:** www.eliezertavaresdeoliveira.com
**Licença (a partir da 2.0.0):** GNU AGPL-3.0-or-later — veja [LICENSE](../LICENSE) e o [ADR-001](adr/ADR-001-licenca-agpl.md)
**Última atualização deste arquivo:** 2026-12-21
**Formato de versão:** [SemVer](https://semver.org/lang/pt-BR/) — `MAJOR.MINOR.PATCH`

---

Este é o **registro oficial de versões do Audivise**: o que já foi feito, o que está em
andamento e o que esperar no futuro. Ele nasce da divisão do roteiro original (Eliezer
Studio v0.1 + roteiro de recursos futuros v0.2–v0.5, escritos em Python) no novo ciclo
de versões **2.0 → 2.9 → 3.0 → 3.1 → …**, no qual o Audivise se torna um estúdio de
gravação, edição e transmissão **concorrente do OBS Studio**, com acessibilidade
extrema para usuários e desenvolvedores cegos — mantendo **Rust + WASM sempre
presentes** na arquitetura.

## Como ler este arquivo

| Ícone | Significado |
| --- | --- |
| ✔ | **Concluído** — entregue em uma versão publicada |
| 🚧 | **Em progresso** — trabalho iniciado, ainda não liberado |
| ⬜ | **Previsto** — planejado, ainda não iniciado |
| 🔭 | **Visão de futuro** — desejável, sem compromisso de versão |

Regras deste roadmap:

1. **Nada é removido.** Todo recurso existente do Audivise 1.0 e todo recurso do
   roteiro original (Eliezer Studio v0.1 e futuros v0.2–v0.5) aparece em alguma versão
   abaixo. A tabela de origem na seção anterior mostra o destino de cada um.
2. **Rust + WASM sempre presentes.** Cada versão a partir da 2.0.0 embarca o núcleo
   em Rust nativo e publica o pacote WASM (`engine/pkg`) — é exigência de arquitetura,
   não opção ([ADR-002](adr/ADR-002-nucleo-rust-nativo.md),
   [ADR-003](adr/ADR-003-wasm-sempre-presente.md)).
3. **Acessibilidade não é fase.** Nenhuma versão sai sem os critérios de
   acessibilidade descritos em [docs/ACESSIBILIDADE.md](ACESSIBILIDADE.md);
   regressões de acessibilidade bloqueiam o release.
4. **Uma versão, um foco.** Minor é lançada quando o foco daquela versão está
   completo; patch (`2.x.1`) corrige defeitos da mesma.
5. **Mudanças de escopo** passam por um novo ADR em `docs/adr/` antes de entrarem
   aqui.

---

## Versão intermediária 1.1.0 — Acesso (linha 1.x, em implementação)

Entre a 1.0 e a era 2.x entra uma única versão intermediária, com um único
foco: resolver a instalação e o acesso, sem mudar o comportamento do
assistente de enquadramento. Decisão registrada no
[ADR-014](adr/ADR-014-distribuicao-1-1-pages-pwa.md).

- Publicação dos arquivos estáticos da 1.x no GitHub Pages, gratuito e com
  HTTPS: abrir um link, autorizar a câmera e usar, sem Python, Node ou
  Termux.
- PWA instalável completo, a partir do `manifest.webmanifest` e do
  `service-worker.js` já existentes na 1.0: adicionar à tela inicial com um
  toque e usar offline depois.
- Motor, limiares, códigos de instrução, idiomas e voz exatamente os da 1.0;
  licença GPL-3.0 da linha 1.x.
- Privacidade local preservada e explicada em linguagem clara, com o teste
  automatizado de privacidade de rede cobrindo o caminho publicado.
- Guia de uso acessível em texto simples, do link ao primeiro enquadramento.

Nada do roadmap 2.x muda por causa da 1.1.0: o estúdio, o Tauri 2 e a AGPL
continuam sendo o salto da 2.0.0, e o modo simples em PWA testado aqui é o
mesmo que o [ADR-013](adr/ADR-013-preservacao-recursos-1-0.md) manda preservar
dentro do estúdio.

---

## 1. O que já foi feito (linha de origem)

### 1.1 Audivise 1.0 ✔ — assistente de enquadramento facial por voz

Versão atual publicada no repositório (Rust → WASM no `engine/`, interface web
offline, PWA, GPL-3.0). **Todos estes recursos permanecem e são preservados na era 2.x**:

| Recurso do Audivise 1.0 | Destino no roadmap 2.x |
| --- | --- |
| Detecção facial com MediaPipe 0.4.1646425229 (versão fixada) | 2.0.0 — painel "Framing Assistido" da cena |
| Motor de decisão em Rust compilado para WASM | 2.0.0 — núcleo, mantido e estendido |
| Orientações por voz ("mova para a direita", "enquadramento perfeito") | 2.0.0 — integração com o barramento de anúncios |
| 27 idiomas de interface e voz, seleção independente | 2.0.0 (pt-BR padrão) e 2.9.0 (os 27 no estúdio) |
| Suporte RTL (hebraico, árabe, persa) | 2.9.0 |
| Botão "Repetir última orientação" | 2.0.0 |
| Anúncio quando nenhuma face é encontrada por > 5 s | 2.0.0 |
| Botão "Sobre o Audivise" narrando a história do projeto | 2.0.0 |
| Alternância de câmera frontal/traseira | 2.0.0 (webcam), 2.7.0 (multicâmera) |
| Servidor local incluído (Python/Node) e funcionamento 100% offline | 2.0.0 — Tauri roda local; sem rede por padrão |
| PWA para Android (instalável) | 2.8.0 — painel de controle remoto herda a PWA |
| `aria-live` em toda comunicação de estado | 2.0.0 — barramento de anúncios |
| Foco visível reforçado (contorno amarelo) e alto contraste | 2.0.0 |
| Auditorias automatizadas com axe-core (WCAG) | 2.0.0 e em todo release |
| Verificação formal em Lean 4 das regras de decisão | 2.6.0 — estendida ao Trocador Cognitivo de Cenas |
| CI/CD com GitHub Actions + testes unitários/E2E/a11y | 2.0.0 |
| Lançadores Windows/macOS/Linux/Android e `LEIA-ME-PRIMEIRO` | 2.0.0 (Windows), 2.5.0 (Linux), 3.0.0 (macOS) |

### 1.2 Eliezer Studio v0.1 (Python) ✔ — implementação de referência, sem Rust/WASM

O script Python completo (app PyQt5 + suíte de testes + CI + README), enviado como
roteiro, está **preservado em `legacy/eliezer-studio-v0.1/` exatamente como foi
escrito: sem Rust e sem WASM**, por decisão do autor ([ADR-007](adr/ADR-007-legado-python-sem-wasm.md)).
Ele serve de referência de comportamento. Cada um de seus recursos chega ao Audivise
2.x reimplementado no núcleo Rust/Tauri na versão indicada:

| Recurso do script v0.1 | Versão alvo no Audivise 2.x |
| --- | --- |
| Captura de tela com `mss` (monitor principal, FPS alvo configurável) | 2.0.0 — captura nativa em Rust |
| Captura de áudio com seleção de dispositivo de entrada | 2.0.0 |
| Configuração de dispositivo de saída para o NVDA (não capturar a voz do leitor) | 2.0.0 — e automatizado em 2.1.0 (APIs nativas) |
| Gravação em MP4 (H.264/AAC via FFmpeg) | 2.0.0 |
| Streaming RTMP (FLV + libx264 + aac) com URL configurável | 2.1.0 |
| Gerenciador de cenas (`SceneManager`: adicionar, trocar, atual) | 2.0.0 — modelo estendido de cenas/fontes |
| Controle por voz em pt-BR (comandos "iniciar transmissão", "mudar para cena…") | 2.0.0 (online) e 2.6.0 (offline, Whisper em Rust/WASM) |
| Feedback sonoro com TTS (`speak`, taxa/velocidade, ativar/desativar) | 2.0.0 |
| UI acessível com `AccessibleName`/`AccessibleDescription` em todos os widgets | 2.0.0 — equivalente ARIA no Tauri |
| Atalhos F9 (stream), F10 (parar), F11 (gravar), Ctrl+N (cena), Ctrl+Shift+F (feedback), Ctrl+Shift+A (áudio) | 2.0.0 — mesmas teclas, compatibilidade mantida |
| Configurações persistentes em SQLite (`settings` chave/valor) | 2.0.0 — SQLite via núcleo Rust |
| Detecção de pico de volume ("Pico de volume detectado…") | 2.6.0 — Trocador Cognitivo de Cenas |
| Mixer de áudio (painel reservado na UI) | 2.1.0 |
| Diálogo de feedback sonoro na inicialização (pergunta se ativa) | 2.0.0 |
| Suíte de testes com cobertura > 90% (pytest/pytest-qt, UI, integração, bordas) | 2.0.0 — portada para Rust (`cargo test`) + Vitest/Playwright |
| CI com GitHub Actions + cobertura (Codecov) | 2.0.0 |

### 1.3 Roteiro de recursos futuros original (v0.2–v0.5) ✔ documentado — destino no 2.x/3.x

O roteiro "Lista de Recursos para Versões Futuras do Eliezer Studio" está preservado
íntegro em
``legacy/eliezer-studio-v0.1/ROTEIRO-FUTURO-ORIGINAL.md`` (pacote de fundação da 2.0, ainda não importado).
Destino de cada item:

| Item do roteiro original | Versão alvo |
| --- | --- |
| **v0.2.1** Legendagem automática com IA (Whisper, pt/en, SRT, legível por leitores) | 2.7.0 |
| **v0.2.2** Efeitos de AR com MediaPipe (filtros faciais, fundos dinâmicos, gestos) | 2.3.0 |
| **v0.2.3** Integração direta com APIs de leitores (nvdaControllerClient, scripts JAWS) | 2.1.0 |
| **v0.2.4** Painel de configurações avançadas (bitrate, codecs, resolução, FPS) | 2.1.0 |
| **v0.3.1** Trocador Cognitivo de Cenas avançado (volume + palavras-chave + visão) | 2.6.0 |
| **v0.3.2** Streaming simultâneo multiplataforma (YouTube/Twitch/Facebook) | 2.9.0 |
| **v0.3.3** Sistema de plugins com pontos de extensão e repositório | 2.4.0 |
| **v0.4.1** Biofeedback (frequência cardíaca, sensores) | 3.1.0 |
| **v0.4.2** Interface BCI (NeuroSky, Emotiv, sinais EEG) | 3.1.0 |
| **v0.4.3** Suporte multiplataforma (Linux e macOS, Orca/VoiceOver) | 2.5.0 (Linux) / 3.0.0 (macOS) |
| **v0.5.1** Internacionalização completa (UI + vozes) | 2.9.0 (herda os 27 idiomas do 1.0) |
| **v0.5.2** Integração com colaboração (chat Twitch/Discord anunciado por leitores) | 2.4.0 (plugin oficial) |
| **v0.5.3** Documentação interativa online (tutoriais texto+áudio acessíveis) | 3.0.0 |
| Considerações gerais: acessibilidade em tudo, cobertura > 90%, CI, divulgação | Permanente — válidas em todas as versões |

### 1.4 Novidades da era 2.0 pedidas pelo autor

- Concorrência direta ao OBS Studio com acessibilidade extrema (diferencial: projeto
  fundado por um autor totalmente cego).
- **Gravação de vídeo e edição de vídeo** no produto (editor gradual: 2.2 → 2.6–2.8 → 3.0).
- **Rust + WASM sempre presentes** em toda a linha 2.x/3.x.
- **Licença AGPL** a partir da 2.0.0 (antes GPL-3.0 no 1.0).
- Registro formal de todas as decisões de arquitetura em `docs/adr/` (ADRs 001–013).

---

## 2. Roadmap da era 2.x — "Audivise Studio"

### 2.0.0 — Fundação Acessível 🚧

> **Foco:** tudo que o script v0.1 fazia, agora sobre o núcleo Rust + WASM com
> interface Tauri 2 acessível — e todos os recursos do Audivise 1.0 preservados.
> Este pacote já entrega a fundação: documentos, ADRs, licença AGPL, legado Python e
> esqueleto de código (`core/` + `src-tauri/` + `ui/`).

**Fundação técnica**

- 🚧 Workspace Rust `audivise-core` (cenas/fontes, eventos de anúncio, erros, captura)
- 🚧 Crate `audivise-wasm` com `wasm-bindgen` publicando `engine/pkg` a cada release
- 🚧 Shell Tauri 2 (`src-tauri/`) com comandos `invoke` e janela acessível
- 🚧 Interface web estática sem dependências (`ui/index.html`), estilo Audivise 1.0
- 🚧 CI (GitHub Actions): `cargo test`, build WASM, lint, auditoria axe-core
- ⬜ Empacotamento Windows (instalador NSIS/MSI) e lançadores herdados

**Gravação completa (o coração da 2.0.0)**

- ⬜ Captura de tela nativa em Rust (DXGI/WGC no Windows), FPS alvo configurável
- ⬜ Captura de webcam (MediaPipe preservado para o Framing Assistido)
- ⬜ Captura de áudio com seleção de dispositivo de entrada/saída (excluir voz do NVDA)
- ⬜ Gravação MP4/H.264+AAC (1080p/30fps mínimo) via FFmpeg
- ⬜ Cenas e fontes: adicionar/remover/reordenar/alternar (Ctrl+N, Tab de cenas)
- ⬜ Controle por voz pt-BR online (mesmos comandos do v0.1)
- ⬜ Feedback sonoro TTS configurável + diálogo inicial ativar/desativar
- ⬜ Integração NVDA: `aria-live` em toda mudança de estado, anúncios de erro/aviso
- ⬜ Atalhos herdados: F9/F10/F11, Ctrl+N, Ctrl+Shift+F, Ctrl+Shift+A
- ⬜ Configurações persistentes (SQLite) e migração das chaves do v0.1
- ⬜ Recursos 1.0 preservados: Framing Assistido, repetir orientação, aviso sem face > 5 s, "Sobre o Audivise", alto contraste, offline por padrão
- ⬜ Cobertura de testes > 90% (porta da suíte pytest do v0.1 para Rust/JS)

### 2.1.0 — Transmissão e Mixer ⬜

- ⬜ Streaming RTMP para Twitch/YouTube/Kick (URL + chave, FLV/H.264/AAC)
- ⬜ Indicadores de saúde da transmissão (bitrate, drops, latência) anunciados por voz
- ⬜ Mixer de áudio real (canais, ganho, mudo, monitoramento por fone)
- ⬜ Painel de configurações avançadas: bitrate, codec, resolução, FPS (roteiro v0.2.4)
- ⬜ Integração direta NVDA Controller Client e scripts JAWS (roteiro v0.2.3)
- ⬜ Autodetecção e configuração automática do dispositivo de saída do leitor de tela

### 2.2.0 — Editor Básico ⬜

> Primeira etapa do **editor gradual** decidido pelo autor.

- ⬜ Biblioteca de gravações com metadados e busca acessível
- ⬜ Cortar (início/fim), aparar (trim) e juntar clipes
- ⬜ Exportar MP4/WebM sem recodificação quando possível (corte inteligente)
- ⬜ Pré-visualização descrita: cada operação é narrada ("corte em 00:03:12 aplicado")
- ⬜ Desfazer/refazer com anúncio por voz

### 2.3.0 — Composição Visual ⬜

- ⬜ Transições entre cenas (corte, fade, slide) com nomes falados
- ⬜ Filtros básicos de vídeo (brilho, contraste, escala) e de áudio (ganho, noise gate)
- ⬜ Chroma key (fundo verde/azul) e supressão de fundo da webcam
- ⬜ Overlays: texto, imagens, relógio, contador de gravação
- ⬜ Efeitos de AR com MediaPipe: filtros faciais e fundos dinâmicos (roteiro v0.2.2)
- ⬜ Cada filtro/efeito tem descrição textual anunciável por leitores de tela

### 2.4.0 — Ecossistema de Plugins WASM ⬜

- ⬜ SDK de plugins em Rust→WASM com sandbox (sem acesso a disco/rede sem permissão)
- ⬜ Pontos de extensão: fontes de vídeo, filtros, automações e painéis
- ⬜ Registro comunitário de plugins (repositório no site do autor)
- ⬜ Plugins oficiais: leitor de chat Twitch/Discord anunciado por leitores de tela (roteiro v0.5.2), plugin de exemplo "Ola Audivise"
- ⬜ Plugins seguem as diretrizes de acessibilidade (anúncios obrigatórios)

### 2.5.0 — Linux e Robustez ⬜

- ⬜ Suporte Linux com Orca (PulseAudio/PipeWire, captura X11/Wayland)
- ⬜ Pacotes Flatpak e AppImage
- ⬜ Replay buffer ("últimos N segundos") com atalho dedicado
- ⬜ Gravação de áudio multifaixa (microfone, sistema e aplicativos separados)
- ⬜ Hotkeys globais configuráveis (também com o app em segundo plano)
- ⬜ Recuperação automática após queda de energia/crash (gravação não corrompida)

### 2.6.0 — Autonomia Cognitiva ⬜

- ⬜ Trocador Cognitivo de Cenas avançado: alterna cenas por volume, palavras-chave
  faladas e análise visual (roteiro v0.3.1; herda o placeholder de pico de volume do v0.1)
- ⬜ Verificação formal em Lean 4 estendida às regras de troca automática de cena
- ⬜ Controle por voz 100% offline (Whisper em Rust→WASM, sem nuvem)
- ⬜ Timeline inicial do editor (faixa única, operações narradas)
- ⬜ Modo "auditório": relatório falado do estado do estúdio sob demanda

### 2.7.0 — Câmera Virtual e Multiview ⬜

- ⬜ Câmera virtual no Windows (saída para Zoom/Meet/Teams)
- ⬜ Multi-monitor e escolha de tela por número/nome falado
- ⬜ Picture-in-Picture e visão multiview navegável por teclado
- ⬜ Legendagem automática com IA: Whisper pt/en, overlay em tempo real e export SRT
  legível por leitores de tela (roteiro v0.2.1)

### 2.8.0 — Timeline Multifaixa e Controle Remoto ⬜

- ⬜ Timeline multifaixa completa (vídeo+áudio) acessível, com keyframes
- ⬜ Waveforms sonificados: tocar o áudio de uma faixa ao navegá-la com o cursor
- ⬜ Dashboard web de controle remoto usando o **mesmo pacote WASM** do estúdio
  (celular/tablet como controle via PWA herdada do 1.0)
- ⬜ Pareamento local seguro (sem nuvem, offline por padrão)

### 2.9.0 — Polimento pré-3.0 ⬜

- ⬜ Encoding por GPU (NVENC, QuickSync, AMF) e metas de performance (60 fps 1080p)
- ⬜ Auditoria WCAG 2.2 AA completa, sem violações críticas no axe-core
- ⬜ Internacionalização completa do estúdio: os 27 idiomas do Audivise 1.0 + RTL
  (roteiro v0.5.1)
- ⬜ Streaming simultâneo para múltiplas plataformas (roteiro v0.3.2)
- ⬜ Guia de otimização para máquinas modestas

### 3.0.0 — Estúdio Completo ⬜

> **Marco MAJOR:** o editor graduado em 2.2/2.6/2.8 se torna editor completo.

- ⬜ Editor completo: timeline multitrack, efeitos empilháveis, presets de exportação
  (YouTube, Twitch, redes sociais), renderização em segundo plano
- ⬜ macOS + VoiceOver (roteiro v0.4.3 finalizado) e pacote notarizado
- ⬜ Marketplace comunitário de plugins dentro do app
- ⬜ Documentação interativa online com tutoriais em texto puro + áudio (roteiro v0.5.3)
- ⬜ Modo de migração OBS: importação de coleção de cenas do OBS Studio

### 3.1.0 — Fronteiras ⬜

- ⬜ Biofeedback: sensores de frequência cardíaca mapeados para automação de cenas
  e efeitos (roteiro v0.4.1)
- ⬜ Interface BCI experimental: NeuroSky/Emotiv, comandos por sinais EEG com
  confirmação falada (roteiro v0.4.2)
- ⬜ Descrição de cena por IA: "o que está em cena" narrado sob demanda para
  usuários cegos

### 3.2.0 e além — Futuro aberto 🔭

- 🔭 Colaboração multi-streamer (estúdio remoto compartilhado)
- 🔭 Companion mobile completo (captura pelo celular como fonte)
- 🔭 Sincronização de perfis na nuvem **opt-in** (privacidade: nunca padrão)
- 🔭 Mais idiomas de voz e reconhecimento offline
- 🔭 Certificação de acessibilidade por organizações de pessoas cegas

---

## 3. Linha do tempo resumida

| Versão | Nome | Foco principal | Status |
| --- | --- | --- | --- |
| 1.0 | Audivise | Enquadramento facial por voz (legado preservado) | ✔ |
| v0.1 | Eliezer Studio (Python) | Referência de captura/gravação/voz (legado) | ✔ |
| 2.0.0 | Fundação Acessível | Núcleo Rust+WASM, Tauri, gravação completa, NVDA | 🚧 |
| 2.1.0 | Transmissão e Mixer | RTMP, mixer, configs avançadas, APIs NVDA/JAWS | ⬜ |
| 2.2.0 | Editor Básico | Cortar/trim/juntar/exportar | ⬜ |
| 2.3.0 | Composição Visual | Transições, filtros, chroma key, AR | ⬜ |
| 2.4.0 | Plugins WASM | SDK, sandbox, registro, chat Twitch/Discord | ⬜ |
| 2.5.0 | Linux e Robustez | Orca, Flatpak/AppImage, replay, multifaixa | ⬜ |
| 2.6.0 | Autonomia Cognitiva | Trocador Cognitivo, voz offline, timeline 1ª faixa | ⬜ |
| 2.7.0 | Câmera Virtual | Câmera virtual, multiview, legendas IA | ⬜ |
| 2.8.0 | Timeline Multifaixa | Editor multitrack, dashboard WASM remoto | ⬜ |
| 2.9.0 | Polimento pré-3.0 | GPU, WCAG 2.2, 27 idiomas, multi-stream | ⬜ |
| 3.0.0 | Estúdio Completo | Editor completo, macOS/VoiceOver, marketplace | ⬜ |
| 3.1.0 | Fronteiras | Biofeedback, BCI, descrição de cena por IA | ⬜ |
| 3.2.0+ | Futuro aberto | Colaboração, mobile, nuvem opt-in | 🔭 |

## 4. Governança

- **Versões patch** (`2.0.1`) corrigem defeitos sem mudar escopo.
- **Versões minor** (`2.1.0`) liberam o foco completo da seção correspondente;
  itens não concluídos adiados precisam de ADR justificativo.
- **Versões major** (`3.0.0`) podem quebrar compatibilidade de perfis/plugins
  (com ferramenta de migração).
- Toda decisão de arquitetura relevante vira um ADR em `docs/adr/`; este arquivo
  referencia ADRs, nunca os substitui.
- O changelog por release fica em `CHANGELOG.md`; este arquivo é o roadmap vivo.

**Legado:** o código Python do Eliezer Studio v0.1 em `legacy/eliezer-studio-v0.1/`
fica congelado como referência (sem Rust/WASM, por decisão do autor —
[ADR-007](adr/ADR-007-legado-python-sem-wasm.md)) e não recebe novas versões.


---

## Roadmap fechado em 24 de dezembro de 2026 (ADRs 015 a 021)

Decisão de Eliezer: desenvolver a 2.0 documentando todas as decisões de
arquitetura e registrando o que será feito até a 3.0, uma versão de cada
vez. Nada do já combinado é retirado; recursos só são acrescentados, e as
provas formais em Lean 4 são preservadas e mantidas no CI (ADR-021).

- 2.0: gravar tela, webcam e microfone com anúncio de cada ação,
  enquadramento preservado, sete idiomas (português, inglês, espanhol,
  francês, italiano, alemão e holandês) na interface e nos anúncios, voz
  só onde houver suporte real. Fatiada em marcos verificáveis (ADR-020).
- 2.1: transmissão ao vivo com chave no cofre do sistema (ADR-017).
- 2.2: cenas e fontes completas.
- 2.3: edição básica acessível.
- 2.4: mais dez idiomas, incluindo RTL.
- 2.5: Linux.
- 2.6: comandos de voz nos idiomas com suporte real.
- 2.7: automação e atalhos globais anunciáveis.
- 2.8: desempenho e arquivos de referência de captura.
- 2.9: os 27 idiomas completos na interface e nos anúncios.
- 3.0: macOS e plugins acessíveis.
