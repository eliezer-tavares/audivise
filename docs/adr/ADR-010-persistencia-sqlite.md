# ADR-010: Persistência — SQLite herdado + perfis exportáveis

- **Data:** 2026-11-07
- **Status:** Aceito
- **Decisor:** Eliezer Tavares de Oliveira
- **Etiquetas:** dados, configuração, migração

## Contexto

O v0.1 persiste configurações em SQLite (tabela `settings` chave/valor, banco
`eliezer_studio.db`), incluindo `stream_url`, `target_fps`, `audio_feedback_enabled`,
`nvda_output_device` e `capture_input_device`. A era 2.x adiciona projetos com cenas,
perfis de saída, biblioteca de gravações e permissões de plugins.

## Decisão

- **SQLite permanece** o armazenamento de configurações e metadados (migrado para o
  núcleo Rust com `rusqlite`), agora com migrações versionadas (`schema_migrations`)
  e as chaves do v0.1 reconhecidas na primeira execução da 2.0.0 (importação
  automática de `eliezer_studio.db` quando existir).
- **Projetos de cenas** são arquivos `.audivise` (TOML com JSON embutido nas fontes)
  legíveis e versionáveis em Git — cenas compartilháveis entre usuários e entre
  desktop/dashboard.
- **Biblioteca de gravações** (2.2.0): metadados em SQLite + mídia em arquivos
  soltos (nada de blob gigante no banco).
- **Permissões de plugins** (2.4.0): armazenadas por plugin com consentimento
  explícito por capacidade (rede, disco, áudio).

## Consequências

- **Positivas:** continuidade direta com os usuários do v0.1; perfis texto facilitam
  suporte remoto por voz/texto (sem depender de inspeção visual de diálogos).
- **Negativas/limitações:** dois formatos (banco + TOML) exigem regras claras —
  configurações sensíveis de dispositivos ficam no banco; conteúdo de cena, no projeto.

## Alternativas consideradas

- **Só arquivos JSON (estilo OBS):** mais simples, mas perde consulta/atualização
  concorrente segura e o caminho de migração do v0.1.
- **Só SQLite:** projetos inteiriços em banco dificultam compartilhamento e
  versionamento; rejeitado para cenas.
