# Acessibilidade no Audivise 2.x

> O Audivise existe porque seu criador, Eliezer Tavares de Oliveira, é totalmente
> cego. Acessibilidade aqui não é checklist de conformidade: é o produto.

## Princípios

1. **Ação ⇒ Anúncio.** Toda ação produz uma mensagem anunciável pelo barramento de
   anúncios do núcleo ([ADR-006](adr/ADR-006-acessibilidade-arquitetural.md)) —
   inclusive ações de voz, atalhos globais e automações.
2. **Teclado primeiro.** 100% das funções operáveis por teclado; nada exige mira
   visual. Os atalhos do Eliezer Studio v0.1 são **mantidos** por compatibilidade.
3. **ARIA equivalente a AccessibleName.** Todo controle tem `aria-label` (ou
   `aria-labelledby`) e `aria-describedby` com descrição de uso — o equivalente
   direto do padrão PyQt5 do v0.1.
4. **Leitores de tela de referência:** **NVDA** (Windows, desde 2.0.0), **Orca**
   (Linux, 2.5.0), **VoiceOver** (macOS, 3.0.0); JAWS via scripts (2.1.0).
5. **Alto contraste e foco visível:** tema escuro de alto contraste padrão, contorno
   de foco amarelo reforçado (herdado do 1.0), respeito a `prefers-reduced-motion`.
6. **Sem dependência de cor:** estados comunicados por texto e som, nunca só por cor.
7. **Idioma:** interface pt-BR padrão; i18n herdando os 27 idiomas do 1.0 na 2.9.0,
   com suporte RTL.

## Mapa de atalhos (2.0.0 — herança do v0.1)

| Tecla | Ação | Anúncio esperado |
| --- | --- | --- |
| F9 | Iniciar transmissão (2.1.0) / pré-armar | "Transmissão iniciada." |
| F10 | Parar transmissão | "Transmissão parada." |
| F11 | Iniciar/parar gravação | "Gravação iniciada." / "Gravação parada." |
| Ctrl+N | Adicionar cena | "Cena X adicionada." |
| Ctrl+Shift+F | Alternar feedback sonoro | "Feedback sonoro ativado/desativado." |
| Ctrl+Shift+A | Configurar áudio (dispositivos) | Diálogo anunciado como "Configuração de Áudio" |
| Tab/Setas | Navegação entre painéis e controles | Nome + descrição + estado de cada controle |
| Ctrl+Shift+R | Repetir última orientação (Framing Assistido, herança do 1.0) | Repete a última orientação falada |
| Ctrl+Shift+P | Pausar ou retomar a gravação (marco 3 da 2.0) | "Gravação pausada." / "Gravação retomada." |
| Ctrl+Shift+E | Anunciar o estado atual (marco 3 da 2.0) | "Estado atual: gravando." |
| Ctrl+Shift+1, 2, 3 | Ativar ou desativar tela, webcam e microfone (marco 3 da 2.0) | "Fonte ativada: tela." |

Novos atalhos por versão entram neste mapa e são anunciados no guia inicial falado.

## Regras de UI (todas as versões)

- Regiões `aria-live="polite"` para progresso/estado; `aria-live="assertive"` +
  `role="alert"` apenas para erros que interrompem a produção;
- Diálogos com `role="dialog"`, `aria-modal`, foco preso, `Esc` cancela, foco
  devolvido ao controle de origem (padrão dos QDialog do v0.1);
- Toda lista (cenas, fontes, gravações) é navegável com setas e anuncia posição
  ("Cena 2 de 3: Aula");
- Barra de status sempre legível por leitores (herança do `status_label` do v0.1);
- Mensagens idênticas às do v0.1 quando o comportamento é o mesmo (ex.:
  "Gravação iniciada.", "Cena alterada para: X") — continuidade para quem já usa;
- Feedback sonoro adicional (TTS) configurável: ativado/desativado por atalho,
  dispositivo de saída selecionável para **não capturar a voz do leitor na
  gravação** — requisito original do autor no v0.1, agora automatizado na 2.1.0
  (autodetecção via APIs de leitores).

## Framing Assistido (recurso do 1.0 preservado)

- Orientações por voz ("mova a câmera para a direita", "enquadramento perfeito!") com
  botão "Repetir última orientação";
- Se nenhuma face for encontrada por mais de 5 segundos, o estúdio anuncia;
- Orientações aparecem também em texto (mesmo conteúdo da fala) para surdocegos e
  para quem usa Braille display;
- Pode ser gravado como overlay ou usado apenas como guia (configurável por cena).

## Verificação de acessibilidade (bloqueio de release)

1. **axe-core** em todos os estados da UI no CI (herança do 1.0) — zero violações
   críticas/serious;
2. **Playwright** percorre fluxos completos por teclado (gravar → parar → editar) e
   verifica que cada passo gerou anúncio `aria-live`;
3. **Manual com NVDA** no Windows por release (checklist assinado no CHANGELOG):
   instalação, primeira execução, configuração de áudio, gravação, parada, saída;
4. **Regressão de anúncios** tratada como defeito bloqueador (ADR-011);
5. Documentação (incluindo este arquivo) validada em texto puro navegável por
   leitores de tela — sem imagens sem `alt`, sem tabelas sem cabeçalho.

## Acessibilidade para desenvolvedores cegos

- Repositório textual: build, testes e release operáveis 100% por CLI;
- CI com saídas textuais claras (sem depender de badges visuais);
- Convenção de commits acessível (`feat(cenas): …` — mensagem lida integralmente);
- Código do legado v0.1 mantém os comentários bilíngues PT/EN como referência de
  estilo para quem aprende lendo código com leitores de tela.
