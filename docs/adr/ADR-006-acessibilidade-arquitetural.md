# ADR-006: Acessibilidade como requisito arquitetural (barramento de anúncios)

- **Data:** 2026-11-07
- **Status:** Aceito
- **Decisor:** Eliezer Tavares de Oliveira
- **Etiquetas:** acessibilidade, nvda, núcleo

## Contexto

Acessibilidade é o diferencial central do Audivise ("concorrente do OBS Studio com
acessibilidade extrema"). No v0.1 o feedback de fala (`speak`) era acoplado à UI
(pyttsx3 + status bar). Uma arquitetura que só trata acessibilidade na camada de
interface deixa lacunas: ações de teclado global, automações, plugins e trocas
automáticas de cena acontecem fora da UI e continuam precisando ser anunciadas.

## Decisão

1. O núcleo Rust expõe um **barramento de anúncios** (`AnnouncementBus`): qualquer
   ação relevante produz um evento `Announcement { mensagem, prioridade }`
   (`Polite`/`Assertive`), independentemente de haver janela visível.
2. A interface Tauri assina o barramento e publica cada evento em uma região
   `aria-live` correspondente — o leitor de tela (NVDA primeiro) anuncia; em
   paralelo, o sintetizador interno (herdeiro do `speak` do v0.1) pode falar quando
   o "feedback sonoro adicional" estiver ativado, com dispositivo de saída
   configurável para **não capturar a voz do leitor na gravação** (requisito do v0.1).
3. Nenhum caminho de código pode contornar o barramento: revisão e testes exigem que
   cada comando novo tenha sua mensagem de anúncio (regra de "Ação ⇒ Anúncio").
4. Anúncios são internacionalizados (chaves, não strings literais) desde a 2.0.0,
   preparando os 27 idiomas da 2.9.0.

## Consequências

- **Positivas:** automações, atalhos globais e plugins (2.4.0+) ganham fala grátis;
  testes automatizados verificam anúncios (Playwright intercepta `aria-live`);
  consistência entre o que a tela mostra e o que o leitor fala.
- **Negativas/limitações:** disciplina de engenharia adicional (regra de revisão);
  risco de enxurrada de anúncios — prioridade `Polite` como padrão e deduplicação no
  barramento.

## Alternativas consideradas

- **Só ARIA na UI (sem barramento):** ações fora da janela ficariam mudas; rejeitado.
- **NVDA Controller Client direto do núcleo:** excelente no Windows (entra na 2.1.0),
  mas não cobre Orca/VoiceOver nem o dashboard web; o barramento permanece a camada
  neutra e o controller vira um "consumidor" adicional.
