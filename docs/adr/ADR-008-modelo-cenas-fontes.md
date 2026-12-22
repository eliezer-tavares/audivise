# ADR-008: Modelo de cenas e fontes (paridade com OBS)

- **Data:** 2026-11-07
- **Status:** Aceito
- **Decisor:** Eliezer Tavares de Oliveira
- **Etiquetas:** modelo de dados, cenas, fontes

## Contexto

O v0.1 tem um `SceneManager` minimalista (dicionário `nome → {sources, output_settings}`)
e abas PyQt5. Para ser concorrente do OBS Studio, o estúdio precisa de composição real:
múltiplas fontes por cena, transformações, ordem em camadas e transições (2.3.0+).

## Decisão

O núcleo Rust modela o estúdio como **Projeto → Cenas → Fontes**:

- `Source`: id, tipo (tela, janela, webcam, imagem, texto, faixa de áudio, fonte de
  plugin WASM), geometria (x, y, largura, altura, rotação, z-order), estado
  (visível/mudo), e propriedades específicas do tipo;
- `Scene`: lista ordenada de fontes + transição de entrada padrão + contexto de áudio;
- `Project`: cenas, cena ativa, perfis de saída (gravação/streaming), atalhos;
- Mudanças de estado são **eventos imutáveis** (log de eventos) — viabiliza
  desfazer/refazer (2.2.0), sincronia com o dashboard remoto (2.8.0) e verificação
  formal das automações (2.6.0, herança do Lean 4 do 1.0);
- O `SceneManager` do v0.1 é mapeado: `add_scene`/`set_current_scene` viram eventos
  `SceneAdded`/`SceneActivated` com os mesmos nomes visíveis ao usuário.

## Consequências

- **Positivas:** paridade conceitual com o OBS (usuários migram facilmente; a 3.0.0
  importa coleções OBS); log de eventos permite auditoria falada ("cena trocada para X
 porque volume alto").
- **Negativas/limitações:** mais complexo que o dicionário do v0.1; mitigado com
  serialização em perfis legíveis e migração automática das chaves SQLite do v0.1.

## Alternativas consideradas

- **Manter o modelo simples do v0.1:** não sustenta camadas/transformações; rejeitado.
- **Modelo de grafo de nós (estilo TouchDesigner):** poderoso, mas inacessível para
  navegação por leitores de tela; a hierarquia Cenas→Fontes é verbalizável
  naturalmente ("Cena 1, fonte 3 de 5, câmera, posição superior esquerda").
