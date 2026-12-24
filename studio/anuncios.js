// Barramento de anúncios (ADR-006): toda ação gera anúncio.
// Nenhuma ação do estúdio é muda: atalho, automação e plugin futuros
// nascem anunciáveis porque passam por aqui.
import { traduzir } from "./i18n.js";

export function criarBarramentoDeAnuncios(idioma = "pt-BR") {
  const ouvintes = new Set();
  const historico = [];
  return {
    anunciar(chave, valores = {}) {
      const texto = traduzir(idioma, chave, valores);
      const anuncio = { chave, texto, idioma };
      historico.push(anuncio);
      for (const ouvinte of ouvintes) ouvinte(anuncio);
      return anuncio;
    },
    assinar(ouvinte) {
      ouvintes.add(ouvinte);
      return () => ouvintes.delete(ouvinte);
    },
    historico: () => [...historico],
    ultimo: () => historico.at(-1) ?? null,
  };
}
