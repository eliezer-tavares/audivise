# ADR-009: Controle por voz em duas fases (online pt-BR → offline Whisper)

- **Data:** 2026-11-07
- **Status:** Aceito
- **Decisor:** Eliezer Tavares de Oliveira
- **Etiquetas:** voz, acessibilidade, privacidade

## Contexto

O v0.1 controla o estúdio por voz com `SpeechRecognition` + Google Speech
(`language='pt-BR'`): "iniciar transmissão", "parar gravação", "mudar para cena X",
"ativar/desativar feedback sonoro", "configurar áudio". Funciona, mas exige internet
e envia áudio para a nuvem — tensão com o princípio 100% offline do Audivise 1.0.

## Decisão

Duas fases, mantendo a **mesma gramática de comandos**:

1. **2.0.0 (paridade com o v0.1):** reconhecimento online pt-BR opcional (desligado
   por padrão; diálogo explica que áudio vai à nuvem). Comandos herdados do v0.1,
   estendidos com "gravar/parar gravação" e "repetir última orientação".
2. **2.6.0 (objetivo):** reconhecimento **offline** com Whisper executado em Rust
   (por trás do trait `Transcriber`), com o modelo leve empacotado e a inferência
   acessível via WASM quando rodar no dashboard. Zero rede.

Em ambas as fases, cada comando reconhecido passa pelo barramento de anúncios
("comando de voz: iniciar transmissão") antes de executar — confirmação audível,
herança do `handle_voice_command` do v0.1.

## Consequências

- **Positivas:** paridade imediata com o v0.1; rota clara para offline; usuários
  cegos ganham um canal de controle que não depende de mira visual em menus.
- **Negativas/limitações:** reconhecimento online tem custo de privacidade — por isso
  começa desativado; Whisper local exige memória/CPU razoáveis — modelos pequenos
  (base/small) com fallback para o modo online.

## Alternativas consideradas

- **Somente offline desde a 2.0.0:** atrasaria a paridade de recursos (prioridade do
  autor para a 2.0.0 é a gravação completa); aceitável como fase 1 com opt-in claro.
- **Comandos por hotkey com dicionário de palavras fixas (matched filtering):**
  robusto e leve, mas cobre menos linguagem natural; pode conviver como modo
  "comandos exatos".
