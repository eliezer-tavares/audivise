# ADR-011: Versionamento SemVer e cadência do roadmap

- **Data:** 2026-11-07
- **Status:** Aceito
- **Decisor:** Eliezer Tavares de Oliveira
- **Etiquetas:** processo, versões

## Contexto

O autor pediu explicitamente: "divida o roteiro a seguir em 2.0, depois 2.1, 2.2,
2.3… 2.9, 3.0, 3.1 e etc." — uma sequência de versões menores previsíveis, em vez de
um único "big bang". O histórico do projeto usa números soltos (1.0, v0.1), sem
política formal.

## Decisão

- **SemVer estrito** (`MAJOR.MINOR.PATCH`) com tag `vX.Y.Z` no Git e release no
  GitHub com binários + pacote WASM (`engine/pkg`) anexados;
- **Cadência alvo:** uma minor a cada ~2 meses na era 2.x (2.0.0 → 2.9.0), ajustável
  por consenso do mantenedor; patches fora de ciclo quando houver defeito crítico;
- **3.0.0** marca a era do editor completo (quebra de compatibilidade de perfis do
  editor gradual é permitida aí, com migrador);
- **Regras de promoção de versão:** minor sai quando o foco daquela seção do
  `versões.md` está completo **e** a suíte de acessibilidade passou (ADR-006);
  regressão de leitores de tela bloqueia o release;
- Este ADR define também a **numeração das decisões**: novos ADRs recebem o próximo
  número (ADR-014, ADR-015, …) e nunca renumeram os existentes.

## Consequências

- **Positivas:** expectativa clara para a comunidade; releases pequenos são mais
  fáceis de testar com NVDA (auditoria manual por release); roadmap já dividido
  exatamente na granularidade pedida pelo autor.
- **Negativas/limitações:** cadência fixa pode pressionar qualidade — a regra de
  bloqueio por acessibilidade tem prioridade sobre a data.

## Alternativas consideradas

- **Versões por data (CalVer):** prioriza o calendário sobre o escopo; pior para
  comunicar "o que tem na 2.5.0".
- **Só major/minor sem patch:** sem espaço para correções rápidas de segurança.
