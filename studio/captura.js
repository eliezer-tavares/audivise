// Marco 2: plano de captura nativa Windows (ADR-020, ADR-022).
// Vídeo: Windows Graphics Capture. Áudio do sistema: WASAPI loopback
// por processo em modo de exclusão, removendo o processo do NVDA,
// para a voz do leitor de telas nunca entrar na gravação.
// Este módulo é o contrato verificável; o executor nativo Tauri/Rust
// obedece a este plano e anuncia cada ação (ADR-006).
import { criarBarramentoDeAnuncios } from "./anuncios.js";
export const PROCESSOS_LEITOR_TELA = ["nvda.exe"];
export function planoCapturaWindows({ processoLeitorTela = "nvda.exe", capturarAudioSistema = true } = {}) {
  return {
    video: { api: "Windows Graphics Capture", fonte: "tela" },
    webcam: { api: "Media Foundation", fonte: "webcam" },
    microfone: { api: "WASAPI captura", fonte: "microfone" },
    audioSistema: capturarAudioSistema ? {
      api: "WASAPI loopback por processo",
      modo: "excluir processo",
      excluirProcessos: [processoLeitorTela.toLowerCase()],
      vozLeitorTelaCapturada: false,
    } : null,
  };
}
export function vozLeitorExcluida(plano) {
  return !plano.audioSistema || (plano.audioSistema.modo === "excluir processo" &&
    plano.audioSistema.excluirProcessos.some(p => PROCESSOS_LEITOR_TELA.includes(p)) &&
    plano.audioSistema.vozLeitorTelaCapturada === false);
}
export function criarCaptura({ idioma = "pt-BR", barramento, ...opcoes } = {}) {
  const anuncios = barramento ?? criarBarramentoDeAnuncios(idioma);
  const plano = planoCapturaWindows(opcoes);
  return {
    plano: () => plano,
    preparar() {
      if (!vozLeitorExcluida(plano)) { anuncios.anunciar("capturaErroNvda"); return { ok: false }; }
      anuncios.anunciar("capturaPreparada"); return { ok: true };
    },
    iniciar() { anuncios.anunciar("capturaIniciada"); return { ok: true }; },
    parar() { anuncios.anunciar("capturaParada"); return { ok: true }; },
    anuncios,
  };
}
