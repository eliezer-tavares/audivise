import { describe, expect, it } from "vitest";
import { criarGravacao, FONTES } from "../../studio/gravacao.js";
import { IDIOMAS_ESTUDIO, MENSAGENS, traduzir } from "../../studio/i18n.js";

describe("audivise estúdio marco 1: gravação anunciável", () => {
  it("inicia, pausa, retoma e para anunciando cada ação", () => {
    const g = criarGravacao();
    expect(g.iniciar()).toEqual({ ok: true, estado: "gravando" });
    expect(g.pausar().estado).toBe("pausado");
    expect(g.retomar().estado).toBe("gravando");
    expect(g.parar().estado).toBe("parado");
    expect(g.anuncios.historico().map((a) => a.chave)).toEqual([
      "gravacaoIniciada", "gravacaoPausada", "gravacaoRetomada", "gravacaoParada",
    ]);
  });

  it("recusa transição inválida e anuncia o erro", () => {
    const g = criarGravacao();
    expect(g.pausar().ok).toBe(false);
    expect(g.anuncios.ultimo().chave).toBe("erroTransicao");
  });

  it("fontes tela, webcam e microfone alternáveis com anúncio", () => {
    const g = criarGravacao();
    expect(g.fontesAtivas()).toEqual(FONTES);
    g.alternarFonte("webcam", false);
    expect(g.fontesAtivas()).toEqual(["tela", "microfone"]);
    expect(g.anuncios.ultimo().texto).toContain("webcam");
  });

  it("enquadramento assistido preservado", () => {
    expect(criarGravacao().enquadramentoPreservado()).toBe(true);
  });

  it("sete idiomas completos, sem chave faltando", () => {
    const chaves = Object.keys(MENSAGENS["pt-BR"]);
    for (const idioma of IDIOMAS_ESTUDIO) {
      expect(Object.keys(MENSAGENS[idioma]).sort()).toEqual([...chaves].sort());
      for (const chave of chaves) expect(traduzir(idioma, chave, { fonte: "tela", acao: "pausar", estado: "parado", idioma: "en" })).not.toContain("{");
    }
  });
});

import { criarCaptura, planoCapturaWindows, vozLeitorExcluida } from "../../studio/captura.js";
import { argumentosFfmpeg, criarCodificador } from "../../studio/ffmpeg.js";

describe("audivise estúdio marco 2: captura Windows e FFmpeg", () => {
  it("plano exclui o processo do NVDA do áudio do sistema", () => {
    const plano = planoCapturaWindows();
    expect(plano.video.api).toBe("Windows Graphics Capture");
    expect(plano.audioSistema.modo).toBe("excluir processo");
    expect(plano.audioSistema.excluirProcessos).toEqual(["nvda.exe"]);
    expect(vozLeitorExcluida(plano)).toBe(true);
  });
  it("captura prepara, inicia e para anunciando", () => {
    const c = criarCaptura();
    expect(c.preparar().ok).toBe(true); c.iniciar(); c.parar();
    expect(c.anuncios.historico().map(a => a.chave)).toEqual(["capturaPreparada","capturaIniciada","capturaParada"]);
  });
  it("FFmpeg subprocesso H.264 e AAC com saída MP4", () => {
    const args = argumentosFfmpeg({ saida: "aula.mp4" });
    expect(args).toContain("libx264"); expect(args).toContain("aac"); expect(args.at(-1)).toBe("aula.mp4");
  });
  it("codificação anuncia início, conclusão e erro", async () => {
    const ok = criarCodificador({ executar: async () => ({ codigo: 0 }) });
    expect((await ok.codificar()).ok).toBe(true);
    const erro = criarCodificador({ executar: async () => ({ codigo: 1 }) });
    expect((await erro.codificar()).ok).toBe(false);
    expect(erro.anuncios.ultimo().chave).toBe("codificacaoErro");
  });
});
