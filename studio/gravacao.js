// Audivise estúdio, marco 1 do estúdio: núcleo verificável da gravação.
// Fontes: tela, webcam e microfone. Enquadramento assistido da 1.x
// preservado (ADR-013). Cada transição anuncia (ADR-006).
// Captura nativa (Windows Graphics Capture, WASAPI) e codificação
// FFmpeg entram nos marcos seguintes registrados no ADR-020; este
// núcleo é a máquina de estados que eles vão obedecer.
import { criarBarramentoDeAnuncios } from "./anuncios.js";

export const FONTES = ["tela", "webcam", "microfone"];
export const ESTADOS = ["parado", "gravando", "pausado"];

const TRANSICOES = {
  iniciar: { de: ["parado"], para: "gravando", anuncio: "gravacaoIniciada" },
  pausar: { de: ["gravando"], para: "pausado", anuncio: "gravacaoPausada" },
  retomar: { de: ["pausado"], para: "gravando", anuncio: "gravacaoRetomada" },
  parar: { de: ["gravando", "pausado"], para: "parado", anuncio: "gravacaoParada" },
};

export function criarGravacao({ idioma = "pt-BR", barramento } = {}) {
  const anuncios = barramento ?? criarBarramentoDeAnuncios(idioma);
  let estado = "parado";
  const fontesAtivas = new Set(FONTES);
  const enquadramentoPreservado = true;

  function agir(acao) {
    const regra = TRANSICOES[acao];
    if (!regra || !regra.de.includes(estado)) {
      anuncios.anunciar("erroTransicao", { acao });
      return { ok: false, estado };
    }
    estado = regra.para;
    anuncios.anunciar(regra.anuncio);
    return { ok: true, estado };
  }

  return {
    iniciar: () => agir("iniciar"),
    pausar: () => agir("pausar"),
    retomar: () => agir("retomar"),
    parar: () => agir("parar"),
    estado: () => estado,
    fontesAtivas: () => FONTES.filter((f) => fontesAtivas.has(f)),
    enquadramentoPreservado: () => enquadramentoPreservado,
    alternarFonte(fonte, ativa) {
      if (!FONTES.includes(fonte)) {
        anuncios.anunciar("erroTransicao", { acao: fonte });
        return { ok: false };
      }
      if (ativa) fontesAtivas.add(fonte); else fontesAtivas.delete(fonte);
      anuncios.anunciar(ativa ? "fonteAtivada" : "fonteDesativada", { fonte });
      return { ok: true, fontesAtivas: this.fontesAtivas() };
    },
    anuncios,
  };
}
