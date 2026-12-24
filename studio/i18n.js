// Audivise estúdio — idiomas do estúdio (ADR-015).
// Sete idiomas na interface e nos anúncios; voz só onde houver suporte real.
export const IDIOMAS_ESTUDIO = ["pt-BR", "en", "es", "fr", "it", "de", "nl"];

export const MENSAGENS = {
  "pt-BR": { gravacaoIniciada: "Gravação iniciada", gravacaoPausada: "Gravação pausada", gravacaoRetomada: "Gravação retomada", gravacaoParada: "Gravação parada", fonteAtivada: "Fonte ativada: {fonte}", fonteDesativada: "Fonte desativada: {fonte}", enquadramentoPreservado: "Enquadramento assistido preservado", erroTransicao: "Ação não permitida no estado atual: {acao}" },
  en: { gravacaoIniciada: "Recording started", gravacaoPausada: "Recording paused", gravacaoRetomada: "Recording resumed", gravacaoParada: "Recording stopped", fonteAtivada: "Source enabled: {fonte}", fonteDesativada: "Source disabled: {fonte}", enquadramentoPreservado: "Assisted framing preserved", erroTransicao: "Action not allowed in the current state: {acao}" },
  es: { gravacaoIniciada: "Grabación iniciada", gravacaoPausada: "Grabación pausada", gravacaoRetomada: "Grabación reanudada", gravacaoParada: "Grabación detenida", fonteAtivada: "Fuente activada: {fonte}", fonteDesativada: "Fuente desactivada: {fonte}", enquadramentoPreservado: "Encuadre asistido preservado", erroTransicao: "Acción no permitida en el estado actual: {acao}" },
  fr: { gravacaoIniciada: "Enregistrement démarré", gravacaoPausada: "Enregistrement en pause", gravacaoRetomada: "Enregistrement repris", gravacaoParada: "Enregistrement arrêté", fonteAtivada: "Source activée : {fonte}", fonteDesativada: "Source désactivée : {fonte}", enquadramentoPreservado: "Cadrage assisté préservé", erroTransicao: "Action non autorisée dans l'état actuel : {acao}" },
  it: { gravacaoIniciada: "Registrazione avviata", gravacaoPausada: "Registrazione in pausa", gravacaoRetomada: "Registrazione ripresa", gravacaoParada: "Registrazione fermata", fonteAtivada: "Sorgente attivata: {fonte}", fonteDesativada: "Sorgente disattivata: {fonte}", enquadramentoPreservado: "Inquadratura assistita preservata", erroTransicao: "Azione non consentita nello stato attuale: {acao}" },
  de: { gravacaoIniciada: "Aufnahme gestartet", gravacaoPausada: "Aufnahme pausiert", gravacaoRetomada: "Aufnahme fortgesetzt", gravacaoParada: "Aufnahme gestoppt", fonteAtivada: "Quelle aktiviert: {fonte}", fonteDesativada: "Quelle deaktiviert: {fonte}", enquadramentoPreservado: "Assistierte Bildausrichtung erhalten", erroTransicao: "Aktion im aktuellen Zustand nicht erlaubt: {acao}" },
  nl: { gravacaoIniciada: "Opname gestart", gravacaoPausada: "Opname gepauzeerd", gravacaoRetomada: "Opname hervat", gravacaoParada: "Opname gestopt", fonteAtivada: "Bron ingeschakeld: {fonte}", fonteDesativada: "Bron uitgeschakeld: {fonte}", enquadramentoPreservado: "Begeleide kadrering behouden", erroTransicao: "Actie niet toegestaan in de huidige staat: {acao}" },
};

export function traduzir(idioma, chave, valores = {}) {
  const catalogo = MENSAGENS[idioma] ?? MENSAGENS["pt-BR"];
  const modelo = catalogo[chave] ?? MENSAGENS["pt-BR"][chave] ?? chave;
  return modelo.replace(/\{(\w+)\}/g, (_, nome) => String(valores[nome] ?? ""));
}
