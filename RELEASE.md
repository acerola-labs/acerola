# Versões

## 0.7.0 · 25 dez 2026

- **Botão da Microsoft Store:** volta a abrir a página do Acerola Reader; o endereço antigo tinha saído do ar.
- **Rodapé com contato:** todos os sites Acerola mostram o e-mail de suporte (`support@acerola.app`) e quem fez.
- **Links em variáveis:** loja, suporte e portfólio vêm das variáveis do repositório, sem mudar código.
- **Dependências em dia.**

## 0.6.0 · 7 dez 2026

- **Imagem no GHCR:** cada versão do hub sai como `ghcr.io/acerola-labs/acerola:X.Y.Z` (amd64 e arm64),
  publicada pela tag de release. O site passa a rodar no k3s do hetzner pelo Argo CD
  (`acerola-labs/acerola-gitops`), e o deploy pelo Komodo sai. O `www.acerola.app` redireciona para
  `acerola.app` pela Cloudflare.
- **Imagem mais segura e reproduzível:** bases fixadas por digest (Node 24 e Caddy 2.11.9), o Caddy roda sem
  root e o sistema de arquivos fica só leitura.

## 0.5.3 · 29 nov 2026

- **Link que abre no WhatsApp:** a imagem de compartilhamento da página inicial e a da página do
  Brand ficam em 1200×630 e leves, do jeito que as redes pedem.

## 0.5.2 · 29 nov 2026

- **Link do Brand com imagem:** compartilhar a página do Brand mostra o print do brand book.

## 0.5.1 · 28 nov 2026

- **Link com cara de Acerola:** compartilhar o hub mostra o banner da marca, e a página do Reader e a
  do Sync mostram a imagem do app com os prints de verdade. Ícone de toque da marca no celular.
- **Sitemap que todo robô lê:** todas as páginas nos dois idiomas, com data de atualização e os
  links entre os idiomas.
- **Para IAs:** o `llms.txt` aponta para os arquivos da marca na CDN.

## 0.4.0 · 28 nov 2026

- **Abertura:** ao abrir o hub, a acerola se desenha no centro, as cores entram juntas e o conteúdo
  aparece. Uma vez por carregamento; com movimento reduzido, a página abre direto.

## 0.3.0 · 28 nov 2026

- **Tema em tempo real:** trocou para claro ou escuro em outra aba ou em outro site Acerola, o hub
  aberto troca na hora, sem recarregar.

## 0.2.2 · 28 nov 2026

- **Deploy pelo webhook da Procedure:** o merge da release na `main` publica o site pelo Komodo; a
  tag cria a release do GitHub. Sai o deploy pela API do Komodo (`site-deploy.yml`).

## 0.2.1 · 28 nov 2026

- **Publicação pela tag:** a versão sai só pela tag. O `site-release.yml` cria a release do GitHub
  e o `site-deploy.yml` publica pelo Komodo; push na `main` não publica mais.
- **Tags com a mensagem da versão**, no lugar do formato de commit.

## 0.2.0 · 27 nov 2026

- **Cards que se mostram clicáveis:** os cards dos apps e dos links mostram a ação ("Ver o app",
  "Baixar o APK", "Ler as docs"…) e a seta no tom da marca, e sobem quando o mouse passa.
- **Logos:** cada app com o seu logo e cada link com o logo de onde vai (Android, Microsoft Store,
  GitHub, Acerola).

## 0.1.1 · 27 nov 2026

- **Deploy:** o Komodo clona o repositório pela conta `acerola-labs`, declarada no `komodo.toml`;
  a Sync deixa de ficar com uma pendência que tentava remover a conta.

## 0.1.0 · 27 nov 2026

- **O hub em acerola.app:** a ideia do Acerola, os apps (reader, sync e brand), os princípios e as
  ideias do que vem depois. Cada app tem a sua página, com o que faz, como baixar e usar, as docs e o
  código.
- **Idioma e tema entre os sites:** `/pt-br` e `/en`, com o cookie `acerola-locale`, e o tema pelo
  cookie `acerola-theme`, os dois valendo para todo site em `acerola.app`.
- **Para robôs:** `sitemap.xml` e `llms.txt` por idioma, com índice na raiz, e `robots.txt`.
- **Deploy:** imagem com Caddy, publicada no hetzner pelo Komodo.
