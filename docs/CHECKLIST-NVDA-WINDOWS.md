# Checklist NVDA e Windows — interface Tauri do Audivise Estúdio

Prova manual em hardware Windows real com NVDA, exigida pelo
ADR-019 e registrada no ADR-023. Texto simples, um passo por vez:
execute, ouça o anúncio esperado e marque passou ou falhou.
Sem este checklist assinado, não há release da 2.0. A versão
1.1.0 no ar não muda com este teste.

## Antes de começar

1. Windows atualizado, NVDA instalado e falando, webcam e
   microfone conectados.
2. Rust estável instalado. No PowerShell, dentro da pasta do
   repositório, entre em `src-tauri` e rode `cargo run`.
3. Anote as versões: Windows, NVDA e data do teste, no fim
   deste arquivo, na sua cópia.

## Passos

NVDA-01. A janela abre e o NVDA anuncia o título Audivise
Estúdio e depois Interface do estúdio pronta. Passou ou falhou.

NVDA-02. Tab desde o início: link pular, idioma, tela, webcam,
microfone, iniciar, pausar, retomar e parar, nessa ordem, cada
um com nome, estado e atalho na descrição. Passou ou falhou.

NVDA-03. Trocar o idioma para English anuncia Language changed
em inglês e os rótulos mudam. Voltar para Português anuncia
Idioma alterado. Passou ou falhou.

NVDA-04. Desmarcar e marcar a webcam com a barra de espaço
anuncia Fonte desativada: webcam e Fonte ativada: webcam.
Passou ou falhou.

NVDA-05. Ctrl+Shift+1, Ctrl+Shift+2 e Ctrl+Shift+3 alternam
tela, webcam e microfone anunciando cada troca, sem mover o
foco. Passou ou falhou.

NVDA-06. Pausar com a gravação parada anuncia o erro de ação
não permitida interrompendo a fala, sem mudar o estado.
Passou ou falhou.

NVDA-07. F11 inicia e anuncia Gravação iniciada. Ctrl+Shift+E
anuncia Estado atual: gravando. Passou ou falhou.

NVDA-08. Ctrl+Shift+P pausa e anuncia Gravação pausada.
Ctrl+Shift+P de novo retoma e anuncia Gravação retomada.
Passou ou falhou.

NVDA-09. Durante a gravação, faça o NVDA falar sem parar,
navegando pela janela. F11 para e anuncia Gravação parada.
Passou ou falhou.

NVDA-10. Reproduza a gravação: sua voz do microfone e o áudio
do sistema estão no arquivo, e a voz do NVDA não está em
nenhum trecho. Este é o passo central do ADR-022. Passou ou
falhou.

NVDA-11. Feche e reabra o aplicativo só pelo teclado. O estado
volta parado, as três fontes voltam marcadas e a interface
anuncia que está pronta. Passou ou falhou.

NVDA-12. Desconecte a webcam e tente gravar: o erro é
anunciado em linguagem clara, sem silêncio e sem travar a
janela. Passou ou falhou.

## Assinatura da prova

Data:
Windows:
NVDA:
Quem testou:
Resultado geral, passou ou falhou:
Observações em texto simples:
