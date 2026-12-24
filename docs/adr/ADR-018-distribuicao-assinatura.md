# ADR-018 — Distribuição, assinatura e atualização

Status: Aceito em 24 de dezembro de 2026.

## Contexto

Instalador Windows sem assinatura dispara o SmartScreen e assusta justamente o público cego. Custo zero é regra do projeto.

## Decisão

Distribuição gratuita pelo GitHub Releases. Sem certificado pago, o aviso do SmartScreen é declarado e a instalação é guiada em texto simples e áudio. Atualização verificada pelo próprio app com anúncio antes de aplicar. A 1.1.0 no GitHub Pages permanece no ar e intocada.

## Consequências

Honestidade sobre o aviso em vez de custo. Nenhuma versão anterior é retirada do ar.
