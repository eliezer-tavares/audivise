# ADR-004: Interface desktop com Tauri 2

- **Data:** 2026-11-07
- **Status:** Aceito
- **Decisor:** Eliezer Tavares de Oliveira
- **Etiquetas:** ui, desktop, acessibilidade

## Contexto

O v0.1 usa PyQt5 com `AccessibleName`/`AccessibleDescription` — funciona, mas acopla
o comportamento à pilha Qt e exige empacotamento pesado. O Audivise 1.0 já tem uma
interface web altamente acessível (ARIA, `aria-live`, alto contraste, auditada com
axe-core) rodando na WebView. A era 2.x precisa unir os dois mundos com o menor
desperdício de trabalho acessível já feito.

## Decisão

A interface desktop é um app **Tauri 2**: núcleo Rust nativo (mesma linguagem do
motor), WebView do sistema (WebView2 no Windows) e frontend web estático em `ui/`
(HTML/CSS/JS sem build obrigatório, filosofia sem dependências do 1.0).

Regras da interface:

- Todos os controles com `role`, `aria-label` ou `aria-labelledby` e `aria-describedby`
  — equivalente direto do padrão `AccessibleName`/`AccessibleDescription` do v0.1;
- Toda mudança de estado publicada em regiões `aria-live="polite"`/`"assertive"`;
- Foco visível reforçado (contorno amarelo, herdado do 1.0), navegação 100% por
  teclado e os mesmos atalhos do v0.1 (F9/F10/F11, Ctrl+N, Ctrl+Shift+F, Ctrl+Shift+A);
- Alto contraste escuro padrão, tema claro opcional, respeito a `prefers-reduced-motion`;
- Auditoria axe-core no CI e testes Playwright para cada estado da interface.

## Consequências

- **Positivas:** reaproveita o design acessível web já validado com NVDA; binários
  pequenos comparados a Electron; núcleo e shell na mesma linguagem (Rust); mesmo
  frontend serve para o dashboard remoto (2.8.0).
- **Negativas/limitações:** diferenças entre WebViews por sistema operacional exigem
  matriz de testes; no Windows priorizamos WebView2 (sempre atualizado); acessibilidade
  da WebView depende da integração UIA do WebView2 — validada com NVDA em cada release.

## Alternativas consideradas

- **GTK4:** acessibilidade nativa (AT-SPI/UIA) sólida, mas abandona a base web do 1.0
  e complica o dashboard; fica como opção para widgets nativos futuros.
- **Electron:** ecossistema maior, porém binários ~10× maiores e dois runtimes;
  rejeitado.
- **Qt/QML (PyQt6):** mantém o v0.1, mas trava o projeto numa segunda linguagem e num
  licenciamento comercial sensível.
