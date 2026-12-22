# ADR-005: FFmpeg como motor de codificação e streaming

- **Data:** 2026-11-07
- **Status:** Aceito
- **Decisor:** Eliezer Tavares de Oliveira
- **Etiquetas:** mídia, encoding, streaming

## Contexto

O v0.1 já confia no FFmpeg (via `ffmpeg-python`) para streaming RTMP e gravação; o
OBS Studio também fundamenta sua saída no FFmpeg/libav. A era 2.x precisa de MP4
H.264/AAC na 2.0.0, streaming RTMP na 2.1.0, edição com corte inteligente na 2.2.0 e
encoding por GPU na 2.9.0.

## Decisão

O núcleo Rust usa **libav (FFmpeg)** como backend de mídia, preferencialmente via
bindings seguros (ex.: `ffmpeg-next`/`ffmpeg-sys-next` compilados juntos; fallback
documentado: processo `ffmpeg` externo como no v0.1). Diretrizes:

- A crate `audivise-core` define um **trait `Encoder`** neutro; a implementação
  FFmpeg fica atrás dele para permitir GPU (NVENC/QSV/AMF na 2.9.0) sem tocar no resto;
- Contêineres de saída: MP4 (gravação), FLV/RTMP (streaming), WebM (exportação);
  demuxers adicionais conforme o editor (2.2.0+) precisar;
- Metadados de acessibilidade embutidos nos arquivos exportados (títulos, descrições
  e faixas de legenda SRT da 2.7.0);
- Versão do FFmpeg fixada por release e registrada no CHANGELOG (reprodutibilidade).

## Consequências

- **Positivas:** estado da arte em formatos e filtros; caminho direto para hardware
  encoders; paridade de recursos com o OBS; o legado v0.1 já valida o runtime.
- **Negativas/limitações:** libav é C — superfície de `unsafe` confinada ao módulo de
  bindings (auditado); licenças: usamos as libs LGPL (libx264 é GPL — o binário final
  GPL/AGPL já é compatível com a escolha do ADR-001); builds por plataforma exigem CI
  dedicado.

## Alternativas consideradas

- **GStreamer:** pipeline poderoso, mas base de contribuidores menor no ecossistema
  Rust e mapeamento mais complexo para os recursos do roteiro.
- **Codecs puros em Rust (ex.: rav1e):** madurez/velocidade insuficientes para H.264
  em tempo real hoje; reavaliar para AV1 futuro.
- **Chamar `ffmpeg` sempre como subprocess:** simples (como o v0.1), porém perde
  controle fino de quadros e filas; mantido apenas como fallback documentado.
