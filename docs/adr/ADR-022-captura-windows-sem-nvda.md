# ADR-022 — Captura nativa Windows sem a voz do NVDA

Status: Aceito em 26 de dezembro de 2026, marco 2 da 2.0.

## Contexto

Gravar a tela capturando também a voz do NVDA expõe a navegação da
pessoa cega e polui o áudio. O ADR-020 registrou este marco.

## Decisão

Vídeo por Windows Graphics Capture; webcam por Media Foundation;
microfone por WASAPI; áudio do sistema por WASAPI loopback por
processo em modo de exclusão, removendo nvda.exe. Codificação por
FFmpeg como subprocesso (ADR-016), H.264 e AAC em MP4. Cada ação
anuncia nos sete idiomas (ADR-006, ADR-015). Contrato verificável em
studio/captura.js e studio/ffmpeg.js, com testes e teorema Lean 4
novo; o executor nativo Tauri/Rust obedece a este plano. Nada é
retirado (ADR-021); a 1.1.0 no ar permanece intocada.

## Consequências

A voz do leitor de telas nunca entra na gravação por construção do
plano. Limite honesto: a prova em hardware Windows com NVDA real é o
checklist manual do marco da interface Tauri (ADR-019).
