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
      for (const chave of chaves) expect(traduzir(idioma, chave, { fonte: "tela", acao: "pausar" })).not.toContain("{");
    }
  });
});
