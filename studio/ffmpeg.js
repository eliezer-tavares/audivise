// Marco 2: codificação FFmpeg como subprocesso (ADR-016).
// Monta os argumentos sem executar; o executor nativo lança o
// subprocesso e qualquer falha vira anúncio, nunca silêncio.
import { criarBarramentoDeAnuncios } from "./anuncios.js";
export function argumentosFfmpeg({ entradaVideo = "pipe:0", entradaAudio = "pipe:3", saida = "gravacao.mp4", largura = 1920, altura = 1080, fps = 30 } = {}) {
  return ["-y","-f","rawvideo","-pix_fmt","bgra","-s",`${largura}x${altura}`,"-r",String(fps),"-i",entradaVideo,
    "-f","f32le","-ar","48000","-ac","2","-i",entradaAudio,
    "-c:v","libx264","-pix_fmt","yuv420p","-r",String(fps),"-c:a","aac","-b:a","160k",
    "-shortest",saida];
}
export function criarCodificador({ idioma = "pt-BR", barramento, executar } = {}) {
  const anuncios = barramento ?? criarBarramentoDeAnuncios(idioma);
  return {
    async codificar(opcoes = {}) {
      const args = argumentosFfmpeg(opcoes);
      anuncios.anunciar("codificacaoIniciada");
      try {
        const resultado = executar ? await executar("ffmpeg", args) : { codigo: 0 };
        if (resultado.codigo !== 0) throw new Error("ffmpeg " + resultado.codigo);
        anuncios.anunciar("codificacaoConcluida", { arquivo: opcoes.saida ?? "gravacao.mp4" });
        return { ok: true, args };
      } catch (e) {
        anuncios.anunciar("codificacaoErro");
        return { ok: false, args, erro: String(e.message ?? e) };
      }
    },
    anuncios,
  };
}
