// Marco 3: contrato verificável da interface Tauri (ADR-004, ADR-023).
// A interface em ui/ e o núcleo Rust em src-tauri/ obedecem a este
// contrato: mesmos controles, mesmos atalhos, mesma ordem de foco e
// anúncio para cada ação (ADR-006). Nada é retirado (ADR-021).

export const CONTROLES = [
  { id: "idioma", tipo: "selecao" },
  { id: "fonte-tela", tipo: "caixa", fonte: "tela" },
  { id: "fonte-webcam", tipo: "caixa", fonte: "webcam" },
  { id: "fonte-microfone", tipo: "caixa", fonte: "microfone" },
  { id: "iniciar", tipo: "botao", acao: "iniciar" },
  { id: "pausar", tipo: "botao", acao: "pausar" },
  { id: "retomar", tipo: "botao", acao: "retomar" },
  { id: "parar", tipo: "botao", acao: "parar" },
];

export const ORDEM_FOCO = CONTROLES.map((c) => c.id);

// Atalhos da interface. F11 é herança do v0.1 (iniciar/parar gravação,
// docs/ACESSIBILIDADE.md); os demais entram no mapa no marco 3.
export const ATALHOS = [
  { teclas: "F11", acao: "alternar-gravacao" },
  { teclas: "Ctrl+Shift+P", acao: "alternar-pausa" },
  { teclas: "Ctrl+Shift+E", acao: "anunciar-estado" },
  { teclas: "Ctrl+Shift+1", acao: "alternar-fonte-tela" },
  { teclas: "Ctrl+Shift+2", acao: "alternar-fonte-webcam" },
  { teclas: "Ctrl+Shift+3", acao: "alternar-fonte-microfone" },
];

// Erro interrompe (assertive); o resto é educado (polite). ADR-006.
export function prioridadeAnuncio(chave) {
  return chave.startsWith("erro") || chave === "capturaErroNvda"
    ? "assertive"
    : "polite";
}

// Passos do checklist manual NVDA/Windows (docs/CHECKLIST-NVDA-WINDOWS.md).
// A prova em hardware real é manual e assinada (ADR-019); estes ids
// ligam o documento aos testes para nenhum passo sumir em silêncio.
export const CHECKLIST_NVDA = [
  "NVDA-01", "NVDA-02", "NVDA-03", "NVDA-04", "NVDA-05", "NVDA-06",
  "NVDA-07", "NVDA-08", "NVDA-09", "NVDA-10", "NVDA-11", "NVDA-12",
];
