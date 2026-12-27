# ADR-023 — Interface Tauri e prova com NVDA em hardware Windows

Status: Aceito em 27 de dezembro de 2026, marco 3 da 2.0.

## Contexto

O ADR-004 escolheu Tauri 2 com frontend web estático em `ui/` e o
ADR-020 fatiou a 2.0 em marcos: núcleo anunciável (marco 1),
captura Windows sem a voz do NVDA e FFmpeg (marco 2, ADR-022) e
agora a interface. O ADR-019 exige checklist manual NVDA por
release, porque leitor de telas em hardware real não se prova em
CI. A 1.1.0 no ar permanece intocada (ADR-018).

## Decisão

Interface em `ui/` (HTML, CSS e JS sem build, filosofia sem
dependências da linha 1.x) servida pela shell Tauri 2 em
`src-tauri/`, com núcleo Rust obedecendo ao mesmo contrato
verificável de `studio/`: máquina de estados parado, gravando e
pausado; fontes tela, webcam e microfone com enquadramento
assistido preservado; cada ação devolve chave de anúncio nos sete
idiomas (ADR-006, ADR-015), erro em `aria-live` assertive e o
resto em polite. Controles com rótulo e descrição, foco visível
amarelo, alto contraste escuro padrão, tema claro opcional e
`prefers-reduced-motion` (ADR-004). Atalhos: F11 iniciar ou parar
(herança do v0.1), Ctrl+Shift+P pausar ou retomar, Ctrl+Shift+E
anunciar o estado, Ctrl+Shift+1, 2 e 3 alternar fontes.

O contrato fica em `studio/interface.js` e testes unitários
conferem que interface, shell e checklist não divergem dele. Um
job de CI em Windows compila e testa o núcleo Rust da shell. A
prova com NVDA é o checklist manual
`docs/CHECKLIST-NVDA-WINDOWS.md`, executado e assinado em
hardware Windows real antes de qualquer release; sem essa
assinatura, a interface está pronta para prova, não provada.
Instalador e release são o marco 4 (ADR-018, ADR-020): o bundle
fica desativado neste marco e nenhuma release é publicada.

## Consequências

A pessoa cega opera o estúdio inteiro por teclado e ouve cada
ação, e a gravação continua sem a voz do NVDA por construção do
plano de captura (ADR-022). Limite honesto: o executor nativo de
captura e codificação obedece aos contratos dos marcos 2 e 3; a
prova ponta a ponta em hardware, com NVDA falando durante a
gravação e ausente no arquivo final, é o checklist assinado.
Nada do já combinado é retirado e as provas em Lean 4 ganham o
sétimo teorema, o de que erro sempre interrompe (ADR-021).
