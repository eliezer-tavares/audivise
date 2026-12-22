# Guia de uso do Audivise 1.1

Texto simples, pensado para leitor de telas. Arquitetado por Eliezer Tavares
de Oliveira.

## O que é

O Audivise guia uma pessoa cega a enquadrar o rosto na câmera, com
orientações faladas em tempo real, até anunciar que o enquadramento está
perfeito. Ele funciona em 27 idiomas de interface e de voz, escolhidos
separadamente no botão Idioma e Voz.

## Privacidade, em linguagem clara

Nenhuma imagem sai do seu aparelho. A detecção do rosto e o motor de decisão
rodam dentro do seu navegador, no seu celular ou computador. Não existe
servidor recebendo sua câmera, não existe nuvem, não existe conta.

Na primeira abertura pelo link, o navegador baixa os arquivos do aplicativo
uma única vez, como baixa qualquer página. Depois disso, o Audivise fica
guardado no aparelho e funciona sem internet. Baixar os arquivos não é
enviar imagem para lugar nenhum.

## Usar pelo link, sem instalar nada

1. Abra o endereço do Audivise no navegador:
   https://eliezer-tavares.github.io/audivise/
2. Aguarde o anúncio de que o motor local está pronto.
3. Pressione o botão Iniciar Assistente.
4. Quando o navegador pedir permissão para usar a câmera, permita.
5. Ouça as orientações e mova o aparelho ou o rosto conforme o pedido, até
   ouvir que o enquadramento está perfeito.
6. O botão Repetir Última Orientação repete a última instrução falada.
7. O botão Trocar Câmera alterna entre a câmera frontal e a traseira.
8. Para parar, pressione o botão Parar Assistente, que é o mesmo botão de
   iniciar depois que ele começa.

## Instalar no aparelho, para usar offline

Instalar é opcional. Depois de instalado, o Audivise abre como aplicativo,
pelo ícone na tela inicial, e funciona sem internet.

- No Android, com Chrome: abra o link, abra o menu do navegador e escolha
  Instalar aplicativo ou Adicionar à tela inicial. Se o botão Instalar o
  Audivise neste aparelho aparecer na página, ele faz o mesmo com um toque.
- No iPhone ou iPad, com Safari: abra o link, toque em Compartilhar e
  depois em Adicionar à Tela de Início.
- No Windows, com Edge ou Chrome: abra o link e escolha Instalar Audivise
  no menu do navegador, ou use o botão Instalar o Audivise neste aparelho
  quando ele aparecer na página.
- No macOS, com Safari: abra o link, abra o menu Arquivo e escolha
  Adicionar ao Dock. Com Chrome, use o menu do navegador e a opção de
  instalar.
- No Linux, com Chrome ou Chromium: abra o link e escolha Instalar Audivise
  no menu do navegador.

## Se algo não funcionar

- A câmera não abre: confira se a permissão de câmera foi permitida para o
  endereço do Audivise nas configurações do navegador. A câmera só funciona
  em endereço seguro, e o link oficial já é seguro.
- Nenhuma voz fala: abra o botão Idioma e Voz e escolha um idioma de voz que
  tenha voz instalada no aparelho. No primeiro uso, o próprio Audivise avisa
  e explica como instalar uma voz do sistema.
- A página abriu sem internet na primeira vez: conecte-se uma vez para o
  navegador baixar os arquivos. Depois disso, o uso offline funciona.
- Quer usar sem o link, do seu jeito: os iniciadores locais da versão 1.0
  continuam no repositório, para Windows, macOS, Linux e Android.

## Versão e decisão de arquitetura

Esta é a versão 1.1.0, intermediária de acesso entre a 1.0 e a era 2.x: ela
muda como a pessoa chega ao assistente, sem mudar o motor, os limiares, os
idiomas ou a voz. A decisão completa está no
[ADR-014](adr/ADR-014-distribuicao-1-1-pages-pwa.md).
