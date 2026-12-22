# ADR-001: Licença AGPL-3.0 a partir da versão 2.0.0

- **Data:** 2026-11-07
- **Status:** Aceito
- **Decisor:** Eliezer Tavares de Oliveira
- **Etiquetas:** licenciamento, jurídico

## Contexto

O Audivise 1.0 é distribuído sob **GNU GPL-3.0**. A era 2.x transforma o projeto em um
estúdio de gravação/edição/transmissão concorrente do OBS Studio, com possibilidade de
hospedagem de plugins, dashboard remoto e futuros serviços conectados. Com GPL-3.0,
uma versão modificada poderia ser executada em servidores (SaaS) sem liberação do
código-fonte correspondente. O autor declarou: "torne a licença a partir de agora AGPL".

## Decisão

Todo o código a partir da **2.0.0** é licenciado sob **GNU Affero General Public
License v3.0 ou posterior (`AGPL-3.0-or-later`)**. O arquivo [LICENSE](../../LICENSE)
contém o texto oficial integral. Regras práticas:

- Cabeçalhos de arquivos-fonte carregam `SPDX-License-Identifier: AGPL-3.0-or-later`
  e a linha de copyright `Copyright (C) 2026 Eliezer Tavares de Oliveira`.
- O código legado Python do Eliezer Studio v0.1 (MIT segundo seu README original)
  passa a ser redistribuído neste repositório sob AGPL-3.0-or-later, com autorização
  do detentor de copyright (o próprio autor).
- Versões 1.x já publicadas permanecem sob GPL-3.0 (não é possível revogar); o
  repositório mantém a mesma família de licenças GNU, então o código pode ser
  incorporado na linha 2.x sob AGPL-3.0-or-later pelo detentor dos direitos.

## Consequências

- **Positivas:** quem oferecer o Audivise como serviço (inclusive o dashboard remoto
  da 2.8.0 e o marketplace da 3.0.0) é obrigado a disponibilizar o código-fonte
  modificado aos usuários da rede — protege o caráter aberto do projeto.
- **Negativas/limitações:** empresas podem evitar incorporar o núcleo em produtos
  proprietários; é o efeito desejado pelo autor, mas reduz um canal de adoção.
- O plugin SDK (2.4.0) deve documentar que plugins carregados no estúdio constituem
  obra derivada combinada e, portanto, também seguem AGPL quando distribuídos.

## Alternativas consideradas

- **Manter GPL-3.0:** não protege contra SaaS fechado; rejeitado pelo objetivo do autor.
- **MIT/Apache-2.0:** permissivas demais, contrariam a filosofia do projeto.
- **Dupla licença AGPL/proprietária:** gera complexidade jurídica e sinal errado para
  uma comunidade de acessibilidade; rejeitada nesta fase.
