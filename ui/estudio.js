// Interface do estúdio (marco 3, ADR-004 e ADR-023).
// Frontend estático sem build, servido pela shell Tauri 2 e também
// aberto direto no navegador para auditoria axe-core. Cada ação
// anuncia em aria-live (ADR-006): erro em assertive, resto em polite.
// As chaves de anúncio são as mesmas de studio/i18n.js; um teste
// unitário confere que nenhum controle, atalho ou chave some daqui.

const TEXTOS = {
  "pt-BR": { pular: "Pular para os controles de gravação", descricao: "Estúdio acessível de gravação. Cada ação é anunciada para o leitor de telas.", idiomaTitulo: "Idioma", idiomaRotulo: "Idioma da interface e dos anúncios", idiomaAjuda: "Sete idiomas neste marco. A troca é anunciada no novo idioma.", fontesTitulo: "Fontes", fontesLegenda: "Fontes da gravação", fonteTela: "Tela", fonteWebcam: "Webcam, com enquadramento assistido preservado", fonteMicrofone: "Microfone", nvdaNota: "O áudio do sistema exclui o processo do NVDA: a voz do leitor de telas nunca entra na gravação.", gravacaoTitulo: "Gravação", estadoRotulo: "Estado atual", iniciar: "Iniciar gravação", pausar: "Pausar gravação", retomar: "Retomar gravação", parar: "Parar gravação", atalhosTitulo: "Atalhos de teclado", atalhoF11: "iniciar ou parar a gravação", atalhoPausa: "pausar ou retomar", atalhoEstado: "anunciar o estado atual", atalhoFontes: "ativar ou desativar tela, webcam e microfone", interfacePronta: "Interface do estúdio pronta", gravacaoIniciada: "Gravação iniciada", gravacaoPausada: "Gravação pausada", gravacaoRetomada: "Gravação retomada", gravacaoParada: "Gravação parada", fonteAtivada: "Fonte ativada: {fonte}", fonteDesativada: "Fonte desativada: {fonte}", erroTransicao: "Ação não permitida no estado atual: {acao}", estadoAtual: "Estado atual: {estado}", idiomaAlterado: "Idioma alterado: {idioma}", erroInterface: "Erro na interface do estúdio", parado: "parado", gravando: "gravando", pausado: "pausado" },
  en: { pular: "Skip to the recording controls", descricao: "Accessible recording studio. Every action is announced to the screen reader.", idiomaTitulo: "Language", idiomaRotulo: "Interface and announcement language", idiomaAjuda: "Seven languages in this milestone. The change is announced in the new language.", fontesTitulo: "Sources", fontesLegenda: "Recording sources", fonteTela: "Screen", fonteWebcam: "Webcam, with assisted framing preserved", fonteMicrofone: "Microphone", nvdaNota: "System audio excludes the NVDA process: the screen reader voice never enters the recording.", gravacaoTitulo: "Recording", estadoRotulo: "Current state", iniciar: "Start recording", pausar: "Pause recording", retomar: "Resume recording", parar: "Stop recording", atalhosTitulo: "Keyboard shortcuts", atalhoF11: "start or stop recording", atalhoPausa: "pause or resume", atalhoEstado: "announce the current state", atalhoFontes: "enable or disable screen, webcam and microphone", interfacePronta: "Studio interface ready", gravacaoIniciada: "Recording started", gravacaoPausada: "Recording paused", gravacaoRetomada: "Recording resumed", gravacaoParada: "Recording stopped", fonteAtivada: "Source enabled: {fonte}", fonteDesativada: "Source disabled: {fonte}", erroTransicao: "Action not allowed in the current state: {acao}", estadoAtual: "Current state: {estado}", idiomaAlterado: "Language changed: {idioma}", erroInterface: "Studio interface error", parado: "stopped", gravando: "recording", pausado: "paused" },
  es: { pular: "Saltar a los controles de grabación", descricao: "Estudio accesible de grabación. Cada acción se anuncia al lector de pantalla.", idiomaTitulo: "Idioma", idiomaRotulo: "Idioma de la interfaz y de los anuncios", idiomaAjuda: "Siete idiomas en este hito. El cambio se anuncia en el nuevo idioma.", fontesTitulo: "Fuentes", fontesLegenda: "Fuentes de grabación", fonteTela: "Pantalla", fonteWebcam: "Cámara web, con encuadre asistido preservado", fonteMicrofone: "Micrófono", nvdaNota: "El audio del sistema excluye el proceso de NVDA: la voz del lector de pantalla nunca entra en la grabación.", gravacaoTitulo: "Grabación", estadoRotulo: "Estado actual", iniciar: "Iniciar grabación", pausar: "Pausar grabación", retomar: "Reanudar grabación", parar: "Detener grabación", atalhosTitulo: "Atajos de teclado", atalhoF11: "iniciar o detener la grabación", atalhoPausa: "pausar o reanudar", atalhoEstado: "anunciar el estado actual", atalhoFontes: "activar o desactivar pantalla, cámara web y micrófono", interfacePronta: "Interfaz del estudio lista", gravacaoIniciada: "Grabación iniciada", gravacaoPausada: "Grabación pausada", gravacaoRetomada: "Grabación reanudada", gravacaoParada: "Grabación detenida", fonteAtivada: "Fuente activada: {fonte}", fonteDesativada: "Fuente desactivada: {fonte}", erroTransicao: "Acción no permitida en el estado actual: {acao}", estadoAtual: "Estado actual: {estado}", idiomaAlterado: "Idioma cambiado: {idioma}", erroInterface: "Error en la interfaz del estudio", parado: "detenido", gravando: "grabando", pausado: "pausado" },
  fr: { pular: "Aller aux contrôles d'enregistrement", descricao: "Studio d'enregistrement accessible. Chaque action est annoncée au lecteur d'écran.", idiomaTitulo: "Langue", idiomaRotulo: "Langue de l'interface et des annonces", idiomaAjuda: "Sept langues dans cette étape. Le changement est annoncé dans la nouvelle langue.", fontesTitulo: "Sources", fontesLegenda: "Sources d'enregistrement", fonteTela: "Écran", fonteWebcam: "Webcam, cadrage assisté préservé", fonteMicrofone: "Microphone", nvdaNota: "L'audio du système exclut le processus NVDA : la voix du lecteur d'écran n'entre jamais dans l'enregistrement.", gravacaoTitulo: "Enregistrement", estadoRotulo: "État actuel", iniciar: "Démarrer l'enregistrement", pausar: "Mettre l'enregistrement en pause", retomar: "Reprendre l'enregistrement", parar: "Arrêter l'enregistrement", atalhosTitulo: "Raccourcis clavier", atalhoF11: "démarrer ou arrêter l'enregistrement", atalhoPausa: "pause ou reprise", atalhoEstado: "annoncer l'état actuel", atalhoFontes: "activer ou désactiver écran, webcam et microphone", interfacePronta: "Interface du studio prête", gravacaoIniciada: "Enregistrement démarré", gravacaoPausada: "Enregistrement en pause", gravacaoRetomada: "Enregistrement repris", gravacaoParada: "Enregistrement arrêté", fonteAtivada: "Source activée : {fonte}", fonteDesativada: "Source désactivée : {fonte}", erroTransicao: "Action non autorisée dans l'état actuel : {acao}", estadoAtual: "État actuel : {estado}", idiomaAlterado: "Langue modifiée : {idioma}", erroInterface: "Erreur dans l'interface du studio", parado: "arrêté", gravando: "enregistrement", pausado: "en pause" },
  it: { pular: "Vai ai controlli di registrazione", descricao: "Studio di registrazione accessibile. Ogni azione è annunciata allo screen reader.", idiomaTitulo: "Lingua", idiomaRotulo: "Lingua dell'interfaccia e degli annunci", idiomaAjuda: "Sette lingue in questa tappa. Il cambio è annunciato nella nuova lingua.", fontesTitulo: "Sorgenti", fontesLegenda: "Sorgenti di registrazione", fonteTela: "Schermo", fonteWebcam: "Webcam, con inquadratura assistita preservata", fonteMicrofone: "Microfono", nvdaNota: "L'audio di sistema esclude il processo NVDA: la voce dello screen reader non entra mai nella registrazione.", gravacaoTitulo: "Registrazione", estadoRotulo: "Stato attuale", iniciar: "Avvia registrazione", pausar: "Metti in pausa la registrazione", retomar: "Riprendi registrazione", parar: "Ferma registrazione", atalhosTitulo: "Scorciatoie da tastiera", atalhoF11: "avviare o fermare la registrazione", atalhoPausa: "pausa o ripresa", atalhoEstado: "annunciare lo stato attuale", atalhoFontes: "attivare o disattivare schermo, webcam e microfono", interfacePronta: "Interfaccia dello studio pronta", gravacaoIniciada: "Registrazione avviata", gravacaoPausada: "Registrazione in pausa", gravacaoRetomada: "Registrazione ripresa", gravacaoParada: "Registrazione fermata", fonteAtivada: "Sorgente attivata: {fonte}", fonteDesativada: "Sorgente disattivata: {fonte}", erroTransicao: "Azione non consentita nello stato attuale: {acao}", estadoAtual: "Stato attuale: {estado}", idiomaAlterado: "Lingua cambiata: {idioma}", erroInterface: "Errore nell'interfaccia dello studio", parado: "fermo", gravando: "registrazione", pausado: "in pausa" },
  de: { pular: "Zu den Aufnahmesteuerungen springen", descricao: "Barrierefreies Aufnahmestudio. Jede Aktion wird dem Screenreader angekündigt.", idiomaTitulo: "Sprache", idiomaRotulo: "Sprache der Oberfläche und der Ansagen", idiomaAjuda: "Sieben Sprachen in diesem Meilenstein. Der Wechsel wird in der neuen Sprache angesagt.", fontesTitulo: "Quellen", fontesLegenda: "Aufnahmequellen", fonteTela: "Bildschirm", fonteWebcam: "Webcam, mit erhaltener Bildausrichtung", fonteMicrofone: "Mikrofon", nvdaNota: "Systemaudio schließt den NVDA-Prozess aus: Die Stimme des Screenreaders gelangt nie in die Aufnahme.", gravacaoTitulo: "Aufnahme", estadoRotulo: "Aktueller Zustand", iniciar: "Aufnahme starten", pausar: "Aufnahme pausieren", retomar: "Aufnahme fortsetzen", parar: "Aufnahme stoppen", atalhosTitulo: "Tastaturkürzel", atalhoF11: "Aufnahme starten oder stoppen", atalhoPausa: "pausieren oder fortsetzen", atalhoEstado: "aktuellen Zustand ansagen", atalhoFontes: "Bildschirm, Webcam und Mikrofon ein- oder ausschalten", interfacePronta: "Studio-Oberfläche bereit", gravacaoIniciada: "Aufnahme gestartet", gravacaoPausada: "Aufnahme pausiert", gravacaoRetomada: "Aufnahme fortgesetzt", gravacaoParada: "Aufnahme gestoppt", fonteAtivada: "Quelle aktiviert: {fonte}", fonteDesativada: "Quelle deaktiviert: {fonte}", erroTransicao: "Aktion im aktuellen Zustand nicht erlaubt: {acao}", estadoAtual: "Aktueller Zustand: {estado}", idiomaAlterado: "Sprache geändert: {idioma}", erroInterface: "Fehler in der Studio-Oberfläche", parado: "gestoppt", gravando: "Aufnahme", pausado: "pausiert" },
  nl: { pular: "Ga naar de opnamebediening", descricao: "Toegankelijke opnamestudio. Elke actie wordt aan de schermlezer aangekondigd.", idiomaTitulo: "Taal", idiomaRotulo: "Taal van de interface en de aankondigingen", idiomaAjuda: "Zeven talen in deze mijlpaal. De wijziging wordt in de nieuwe taal aangekondigd.", fontesTitulo: "Bronnen", fontesLegenda: "Opnamebronnen", fonteTela: "Scherm", fonteWebcam: "Webcam, met behouden begeleide kadrering", fonteMicrofone: "Microfoon", nvdaNota: "Systeemaudio sluit het NVDA-proces uit: de stem van de schermlezer komt nooit in de opname.", gravacaoTitulo: "Opname", estadoRotulo: "Huidige staat", iniciar: "Opname starten", pausar: "Opname pauzeren", retomar: "Opname hervatten", parar: "Opname stoppen", atalhosTitulo: "Sneltoetsen", atalhoF11: "opname starten of stoppen", atalhoPausa: "pauzeren of hervatten", atalhoEstado: "de huidige staat aankondigen", atalhoFontes: "scherm, webcam en microfoon in- of uitschakelen", interfacePronta: "Studio-interface klaar", gravacaoIniciada: "Opname gestart", gravacaoPausada: "Opname gepauzeerd", gravacaoRetomada: "Opname hervat", gravacaoParada: "Opname gestopt", fonteAtivada: "Bron ingeschakeld: {fonte}", fonteDesativada: "Bron uitgeschakeld: {fonte}", erroTransicao: "Actie niet toegestaan in de huidige staat: {acao}", estadoAtual: "Huidige staat: {estado}", idiomaAlterado: "Taal gewijzigd: {idioma}", erroInterface: "Fout in de studio-interface", parado: "gestopt", gravando: "opname", pausado: "gepauzeerd" },
};

const TRANSICOES = {
  iniciar: { de: ["parado"], para: "gravando", anuncio: "gravacaoIniciada" },
  pausar: { de: ["gravando"], para: "pausado", anuncio: "gravacaoPausada" },
  retomar: { de: ["pausado"], para: "gravando", anuncio: "gravacaoRetomada" },
  parar: { de: ["gravando", "pausado"], para: "parado", anuncio: "gravacaoParada" },
};
const FONTES = ["tela", "webcam", "microfone"];

let idioma = "pt-BR";
let estado = "parado";
const $ = (id) => document.getElementById(id);
const t = (chave, valores = {}) =>
  (TEXTOS[idioma][chave] ?? TEXTOS["pt-BR"][chave] ?? chave)
    .replace(/\{(\w+)\}/g, (_, nome) => String(valores[nome] ?? ""));

function anunciar(chave, valores = {}) {
  const texto = t(chave, valores);
  const alvo = chave.startsWith("erro") ? $("alertas") : $("anuncios");
  // Limpar e reescrever garante anúncio mesmo repetindo o mesmo texto.
  alvo.textContent = "";
  requestAnimationFrame(() => { alvo.textContent = texto; });
}

function mostrarEstado() { $("estado").textContent = t(estado); }

async function invocar(comando, args) {
  const tauri = globalThis.__TAURI__;
  if (!tauri?.core?.invoke) return null;
  return tauri.core.invoke(comando, args);
}

async function agir(acao) {
  try {
    const resposta = await invocar("agir_gravacao", { acao });
    if (resposta) {
      estado = resposta.estado;
      mostrarEstado();
      anunciar(resposta.chave, { acao });
      return;
    }
  } catch { anunciar("erroInterface"); return; }
  const regra = TRANSICOES[acao];
  if (!regra || !regra.de.includes(estado)) {
    anunciar("erroTransicao", { acao });
    return;
  }
  estado = regra.para;
  mostrarEstado();
  anunciar(regra.anuncio);
}

async function alternarFonte(fonte, ativa) {
  try {
    const resposta = await invocar("alternar_fonte", { fonte, ativa });
    if (resposta) { anunciar(resposta.chave, { fonte }); return; }
  } catch { anunciar("erroInterface"); return; }
  anunciar(ativa ? "fonteAtivada" : "fonteDesativada", { fonte });
}

function aplicarIdioma(novo) {
  idioma = TEXTOS[novo] ? novo : "pt-BR";
  document.documentElement.lang = idioma;
  for (const el of document.querySelectorAll("[data-i18n]")) {
    el.textContent = t(el.dataset.i18n);
  }
  mostrarEstado();
}

for (const acao of Object.keys(TRANSICOES)) {
  $(acao).addEventListener("click", () => agir(acao));
}
for (const fonte of FONTES) {
  $(`fonte-${fonte}`).addEventListener("change", (e) =>
    alternarFonte(fonte, e.target.checked));
}
$("idioma").addEventListener("change", (e) => {
  aplicarIdioma(e.target.value);
  anunciar("idiomaAlterado", { idioma: e.target.selectedOptions[0].textContent });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "F11") {
    e.preventDefault();
    agir(estado === "parado" ? "iniciar" : "parar");
  } else if (e.ctrlKey && e.shiftKey && e.code === "KeyP") {
    e.preventDefault();
    agir(estado === "gravando" ? "pausar" : "retomar");
  } else if (e.ctrlKey && e.shiftKey && e.code === "KeyE") {
    e.preventDefault();
    anunciar("estadoAtual", { estado: t(estado) });
  } else if (e.ctrlKey && e.shiftKey && ["Digit1", "Digit2", "Digit3"].includes(e.code)) {
    e.preventDefault();
    const fonte = FONTES[Number(e.code.at(-1)) - 1];
    const caixa = $(`fonte-${fonte}`);
    caixa.checked = !caixa.checked;
    alternarFonte(fonte, caixa.checked);
  }
});

aplicarIdioma("pt-BR");
$("titulo").focus();
anunciar("interfacePronta");
