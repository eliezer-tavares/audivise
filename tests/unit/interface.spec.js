import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  ATALHOS, CHECKLIST_NVDA, CONTROLES, ORDEM_FOCO, prioridadeAnuncio,
} from "../../studio/interface.js";
import { IDIOMAS_ESTUDIO, MENSAGENS } from "../../studio/i18n.js";

const ler = (caminho) => readFileSync(caminho, "utf-8");
const html = ler("ui/index.html");
const js = ler("ui/estudio.js");
const css = ler("ui/estudio.css");
const checklist = ler("docs/CHECKLIST-NVDA-WINDOWS.md");

describe("audivise estúdio marco 3: interface Tauri e NVDA", () => {
  it("todos os controles do contrato existem na interface", () => {
    for (const controle of CONTROLES) {
      expect(html).toContain(`id="${controle.id}"`);
    }
    expect(ORDEM_FOCO).toEqual([
      "idioma", "fonte-tela", "fonte-webcam", "fonte-microfone",
      "iniciar", "pausar", "retomar", "parar",
    ]);
  });

  it("regiões aria-live polite e assertive presentes", () => {
    expect(html).toContain('id="anuncios" aria-live="polite"');
    expect(html).toContain('role="alert" aria-live="assertive"');
    expect(prioridadeAnuncio("gravacaoIniciada")).toBe("polite");
    expect(prioridadeAnuncio("erroTransicao")).toBe("assertive");
    expect(prioridadeAnuncio("capturaErroNvda")).toBe("assertive");
  });

  it("todos os atalhos do contrato estão na interface", () => {
    for (const atalho of ATALHOS) {
      expect(html + js).toContain(atalho.teclas.split("+").at(-1));
    }
    expect(js).toContain('"F11"');
    expect(js).toContain('"KeyP"');
    expect(js).toContain('"KeyE"');
  });

  it("sete idiomas na interface, sem chamada externa", () => {
    for (const idioma of IDIOMAS_ESTUDIO) {
      expect(js).toContain(idioma === "pt-BR" ? '"pt-BR"' : `${idioma}:`);
      expect(MENSAGENS[idioma].interfacePronta).toBeTruthy();
      expect(MENSAGENS[idioma].estadoAtual).toContain("{estado}");
    }
    expect(html + js + css).not.toMatch(/https?:\/\//);
  });

  it("shell Tauri serve ui/, sem bundle neste marco", () => {
    const conf = JSON.parse(ler("src-tauri/tauri.conf.json"));
    expect(conf.build.frontendDist).toBe("../ui");
    expect(conf.app.withGlobalTauri).toBe(true);
    expect(conf.bundle.active).toBe(false);
    const lib = ler("src-tauri/src/lib.rs");
    for (const comando of ["agir_gravacao", "alternar_fonte", "estado_atual", "plano_captura"]) {
      expect(lib).toContain(comando);
    }
    expect(lib).toContain("nvda.exe");
  });

  it("checklist NVDA tem todos os passos do contrato", () => {
    for (const passo of CHECKLIST_NVDA) expect(checklist).toContain(passo);
    expect(CHECKLIST_NVDA).toHaveLength(12);
  });

  it("foco visível amarelo e movimento reduzido respeitados", () => {
    expect(css).toContain(":focus-visible");
    expect(css).toContain("#ffd700");
    expect(css).toContain("prefers-reduced-motion");
  });
});
