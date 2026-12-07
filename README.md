# Acerola

<p align="center">
  <img src="https://cdn.acerola.app/banners/acerola/github/2560x1280.png" alt="Acerola: sua mídia, do seu jeito" width="85%">
</p>

O ponto de entrada de tudo que é Acerola: **[acerola.app](https://acerola.app)**.

Acerola é uma família de apps para quem quer cuidar da própria biblioteca de mídia: ler, assistir e
acompanhar o que consome, com os dados na própria máquina ou no próprio servidor. Este repositório é
o hub: a página que explica a ideia, leva a cada app (o que é, os downloads, as docs e o código) e
guarda os planos do que vem depois.

## Projetos

| Projeto | O que é | Links |
|---|---|---|
| [acerola-reader](https://github.com/acerola-labs/acerola-reader) | Leitor de quadrinhos e mangás para desktop e Android, com sincronização P2P entre os seus dispositivos | [docs](https://docs.reader.acerola.app) · [downloads](https://github.com/acerola-labs/acerola-reader/releases) |
| [acerola-sync](https://github.com/acerola-labs/acerola-sync) | Extensão que marca sozinha o que você assiste e lê na sua lista do AniList, com o seu próprio server espelhando tudo | [docs](https://github.com/acerola-labs/acerola-sync#readme) · [downloads](https://github.com/acerola-labs/acerola-sync/releases) |
| [acerola-brand](https://github.com/acerola-labs/acerola-brand) | A marca e o padrão de projeto: cores, tipografia, ícones, mascote, componentes e regras | [brand book](https://brand.acerola.app) · [arquivos](https://cdn.acerola.app) |

## Princípios

- **Self-host primeiro.** Cada app roda na sua máquina ou no seu servidor. Nada depende de uma nuvem
  nossa: o server do sync, o relay do reader e os sites sobem com um compose.
- **Seus dados ficam com você.** Biblioteca, progresso e histórico moram nos seus dispositivos. Quando
  precisam viajar, vão direto entre eles.
- **P2P ou rede local.** Os dispositivos se encontram e sincronizam entre si, pela rede local ou P2P
  (iroh), com relay só para atravessar NAT.
- **Uma marca, um padrão.** Todos os apps seguem o mesmo design system e o mesmo padrão de projeto
  (acerola-brand).
- **Código aberto**, sob MPL-2.0.

## Ideias e próximos passos

Nada aqui é promessa: é a direção que os projetos devem seguir.

- **Sync além de anime e mangá.** Acompanhar filmes e séries pelo **TMDB** e, talvez, pelo
  **Letterboxd**. Falta validar o melhor caminho: o TMDB tem API aberta; o Letterboxd não tem API
  pública, então pode ser importação/exportação de listas ou integração parcial.
- **acerola-video.** O equivalente do reader para mídias de vídeo: biblioteca própria, progresso
  sincronizado e os mesmos princípios de self-host e P2P.
- **Reader e video em todas as plataformas.** Web, desktop e Android, com o mesmo modelo:
  - o **desktop funciona como agente**: guarda a biblioteca e serve os outros dispositivos;
  - quem usa só a **web** baixa um **agente leve** (sem a interface do desktop) e o navegador se conecta
    a ele;
  - tudo conversa por **P2P ou pela rede local**, sem servidor central.
- **Documentação de todos os projetos** ligada a partir daqui, com o design system num Storybook só.

## O site

| Página | O que mostra |
| --- | --- |
| `/pt-br/`, `/en/` | a ideia, os apps, os princípios e as ideias |
| `/pt-br/<app>/`, `/en/<app>/` | cada app: o que faz, como baixar e usar, docs e código |

Cada idioma fica no seu prefixo, com o seu `sitemap.xml` e o seu `llms.txt`; na raiz ficam o
`robots.txt` e os índices `/sitemap.xml` e `/llms.txt`. Endereço sem prefixo vai para o idioma do
cookie `acerola-locale`, e o tema segue o cookie `acerola-theme`: os dois valem para todo site em
`acerola.app`. Fontes, ícone, mascote, ícones de toque e a imagem de compartilhamento (o banner do
GitHub e, nas páginas do Reader e do Sync, a arte de cada app) vêm da CDN da marca
(`cdn.acerola.app`).

## Estrutura

```
acerola/
├── acerola/                  o site (SvelteKit 3 + Svelte 5 + TypeScript + Tailwind v4 + GSAP)
│   ├── .config/docker/       imagem com Caddy (dockerfile, caddyfile, compose.yml)
│   ├── messages/             i18n: pt-br.json · en.json (Paraglide)
│   ├── paraglide.config.ts   idioma em /pt-br e /en, cookie compartilhado
│   └── src/
│       ├── lib/data/apps.ts  os apps e os links de cada um
│       ├── lib/theme/        tokens do Tailwind (cópia exata do acerola-brand)
│       └── routes/           /, /[app], sitemap.xml, llms.txt, robots.txt
├── scripts/                  git/ · design/ · i18n/ · release/ (o padrão Acerola)
├── .claude/                  settings.json (hooks) · skills/acerola-{design,project,git}
├── .github/                  site-{tests,release}.yml · templates de issue e PR · CODEOWNERS · dependabot
├── acerola.config.json       commit.scopes, design e i18n
└── CLAUDE.md · CONTRIBUTING.md · RELEASE.md · LICENSE · .gitmessage · .editorconfig · lefthook.yml
```

## Começar

```bash
node scripts/git/setup-git.mjs     # Git-Flow, template de commit e hooks (precisa do lefthook)
cd acerola
npm install
npm run dev                        # http://localhost:5173
```

| Comando | Para quê |
| --- | --- |
| `npm run check` / `npm run lint` | tipos, Prettier e ESLint |
| `npm test` | testes (dados dos apps, sitemap, llms.txt, cookies) |
| `npm run build` | site estático em `build/` |
| `node scripts/design/check-design.mjs` | confere o design |
| `node scripts/i18n/check-i18n.mjs` | confere o i18n |

## Publicação

A `main` só recebe o merge da release (skill `acerola-git`). A tag `vX.Y.Z`, com a mensagem da
versão, é o que publica. Push na `develop` nunca publica.

- **Release** ([`site-release.yml`](.github/workflows/site-release.yml)), pela tag: lint, tipos,
  design, i18n, testes, build, a release do GitHub com as notas do `RELEASE.md` e a imagem
  `ghcr.io/acerola-labs/acerola:X.Y.Z` (amd64 e arm64), de `acerola/.config/docker/dockerfile`. O
  deploy é do [`acerola-gitops`](https://github.com/acerola-labs/acerola-gitops) (Argo CD no k3s),
  com `acerola.app` e o `www` redirecionando para ele.
- **Testes** ([`site-tests.yml`](.github/workflows/site-tests.yml)): em todo PR e push na
  `develop` e na `main`.

A imagem serve o site na porta 3000, sem root e com o sistema de arquivos só leitura (só `/tmp`
gravável). Local:

```bash
docker compose -f acerola/.config/docker/compose.yml up --build -d   # http://localhost:8080
```

## Licença

[MPL-2.0](LICENSE). As fontes da marca, servidas pela CDN, seguem a SIL Open Font License 1.1.
