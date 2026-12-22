# ADR-014: Distribuição da linha 1.x — versão intermediária 1.1.0 via GitHub Pages e PWA instalável

- **Data:** 2026-12-21
- **Status:** Aceito
- **Decisor:** Eliezer Tavares de Oliveira
- **Etiquetas:** distribuição, instalação, acessibilidade, privacidade, versões

## Contexto

O Audivise 1.0.0 é um assistente de enquadramento facial guiado por voz para
pessoas cegas: detecção facial com MediaPipe e motor de decisão em Rust
compilado para WebAssembly, rodando inteiramente no dispositivo do usuário,
sem servidor, nuvem ou rede durante o uso, com interface e voz em 27 idiomas
e verificação formal em Lean 4.

O problema da 1.0 não é o motor, é a chegada até ele. Para usar, a pessoa
precisa baixar o pacote e subir um servidor local com Python ou Node, ou usar
Termux no Android. Essa é uma barreira alta justamente para o público que o
projeto serve: quem mais precisa do Audivise é quem menos consegue instalá-lo
desse jeito. A câmera do navegador também exige contexto seguro (HTTPS ou
localhost), o que o servidor local resolve de forma trabalhosa e a abertura
direta do arquivo não resolve.

A era 2.x já está decidida e registrada nos ADR-001 a ADR-013: estúdio
acessível de gravação, edição e transmissão, núcleo Rust nativo, WASM sempre
presente, shell desktop Tauri 2, FFmpeg, acessibilidade arquitetural e
preservação integral dos recursos do 1.0, incluindo o modo simples em PWA
(ADR-013). O instalador nativo do Tauri 2 resolverá a instalação no desktop
na 2.0, mas a 2.0 é um salto grande e não deve ser apressada por causa de um
problema de distribuição da linha 1.x.

Falta, portanto, uma versão intermediária entre a 1.0 e a 2.0, com um único
foco: resolver o acesso, sem tocar no comportamento do assistente.

## Decisão

Criar a **versão 1.1.0, intermediária de acesso**, na linha 1.x, sob a mesma
licença GPL-3.0 da 1.0 (a AGPL do ADR-001 vale a partir da 2.0.0), com este
escopo fechado:

- **Uso sem instalar nada:** publicar os arquivos estáticos da 1.x no
  **GitHub Pages**, gratuito e com HTTPS, para a pessoa abrir um link,
  autorizar a câmera e usar. Nada de Python, Node ou Termux para o usuário
  final.
- **Instalável de verdade:** completar o **PWA** que a 1.0 já iniciou
  (`manifest.webmanifest` e `service-worker.js` existentes), para a pessoa
  adicionar o Audivise à tela inicial do celular ou do computador com um
  toque e depois usá-lo offline, como aplicativo.
- **Nenhuma mudança de comportamento:** motor de decisão, limiares, ordem de
  avaliação, códigos de instrução, idiomas e voz permanecem exatamente os da
  1.0. A 1.1.0 muda como a pessoa chega ao assistente, não o que ele faz.
  Qualquer mudança de comportamento continua sendo assunto da era 2.x.
- **Privacidade preservada e explicada:** baixar os arquivos estáticos uma
  vez, do GitHub Pages, não é enviar imagem para servidor nenhum. Depois do
  primeiro carregamento, o service worker serve tudo localmente e o uso é
  offline. Nenhum quadro da câmera, nenhuma medição e nenhum dado pessoal sai
  do dispositivo. O teste automatizado de privacidade de rede continua
  valendo e passa a cobrir também o caminho publicado. Isso fica escrito em
  linguagem clara no guia de uso, porque é a primeira dúvida legítima de quem
  lê que o Audivise é 100% local.
- **Guia de uso acessível:** passo a passo em texto simples, pensado para
  leitor de telas, do link até o primeiro enquadramento, incluindo como
  instalar o PWA em cada plataforma e como usar offline depois.
- **Documentação antes do código:** este ADR, o índice de ADRs, o roadmap em
  `docs/versoes.md` e o `CHANGELOG.md` entram no repositório antes de
  qualquer mudança de distribuição, conforme a regra de que nenhuma mudança
  arquitetural entra sem ADR correspondente.

Fora do escopo da 1.1.0, explicitamente: instalador nativo (assunto do Tauri
2 na 2.0, ADR-004), lojas de aplicativos, qualquer recurso do estúdio 2.x,
mudança de limiares ou do motor, e medição com usuários, que é trabalho
próprio e não deve atrasar a distribuição.

## Consequências

- **Positivas:** o Audivise passa a ser usável por quem ele foi feito para
  servir, com um link; o custo continua zero, sem nuvem paga; a promessa de
  privacidade local fica intacta e mais bem explicada; a 2.0 ganha tempo para
  ser feita sem pressa, e o modo simples em PWA já nasce testado para ser
  preservado dentro do estúdio, como manda o ADR-013.
- **Negativas/limitações:** o primeiro acesso exige internet para baixar os
  arquivos; o GitHub Pages impõe os limites de um serviço gratuito de
  hospedagem estática; navegadores diferentes tratam a instalação de PWA de
  formas diferentes, o que exige o guia por plataforma e teste manual com
  leitores de tela antes do release, como já exige o ADR-011. A ativação do
  GitHub Pages é um clique do mantenedor nas configurações do repositório,
  fora do alcance de qualquer automação de código.

## Alternativas consideradas

- **Esperar a 2.0 com instalador Tauri:** resolve o desktop, mas mantém a
  barreira de instalação por todo o desenvolvimento do estúdio e não atende
  o celular. Rejeitada como única resposta; o Tauri continua sendo o caminho
  da 2.0.
- **Instalador nativo já na linha 1.x (Electron, Tauri ou empacotador
  Python):** antecipa decisão da 2.0, cria uma segunda pilha de empacotamento
  para manter e não resolve o uso imediato por link. Rejeitada.
- **Hospedagem paga ou domínio próprio com servidor:** custo recorrente sem
  necessidade, já que os arquivos são estáticos, e enfraquece a mensagem de
  que nada roda em servidor. Rejeitada; custo zero é regra do projeto.
- **Lojas de aplicativos (Google Play, Microsoft Store):** contas de
  desenvolvedor pagas, revisão externa e prazo fora do controle do projeto
  para distribuir o que um link já distribui. Rejeitada para a 1.1.0; pode
  ser reavaliada na era 2.x.
- **Não fazer nada e manter o servidor local:** mantém o melhor motor longe de
  quem precisa dele. Rejeitada.
