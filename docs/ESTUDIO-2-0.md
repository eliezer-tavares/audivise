# Audivise 2.0 — estúdio, marcos 1, 2 e 3

Núcleo verificável da gravação do estúdio acessível: fontes tela, webcam e
microfone, máquina de estados parar, gravar, pausar e retomar, com anúncio
de cada ação pelo barramento (ADR-006), enquadramento assistido da linha 1.x
preservado (ADR-013) e sete idiomas na interface e nos anúncios (ADR-015).

Marcos seguintes da 2.0, registrados no ADR-020: captura nativa no Windows
sem capturar a voz do NVDA, codificação com FFmpeg como subprocesso
(ADR-016), interface Tauri 2 provada com NVDA e instalador guiado
(ADR-018). Roadmap completo até a 3.0 no ADR-020. Nada do já combinado é
retirado, e as provas formais em Lean 4 seguem no CI (ADR-021). A versão
1.1.0 no ar permanece intocada.

Marco 2, 26 de dezembro de 2026: captura nativa Windows sem capturar a voz do NVDA (ADR-022) e codificação FFmpeg como subprocesso, com anúncio nos sete idiomas, testes e teorema Lean 4 novo.

Marco 3, 27 de dezembro de 2026: interface Tauri 2 em `ui/` e
`src-tauri/` obedecendo ao contrato de `studio/interface.js`, com
anúncio de cada ação nos sete idiomas, atalhos de teclado, testes
unitários e de ponta a ponta com axe-core, job de CI em Windows
para o núcleo Rust da shell e o sétimo teorema em Lean 4
(ADR-023). A prova com NVDA em hardware Windows real é o
checklist manual `docs/CHECKLIST-NVDA-WINDOWS.md`, com 12 passos
para executar e assinar antes de qualquer release; sem essa
assinatura a interface está pronta para prova, não provada.
Instalador e release são o marco 4, sem bundle neste marco e com
a 1.1.0 no ar preservada.
