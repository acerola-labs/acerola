# Acerola — regras do projeto

O hub da marca em acerola.app: a ideia do Acerola, os apps (reader, sync, brand), as docs, os
downloads e o código de cada um, e as ideias do que vem depois.

## Regra core: mensagem de tag 🔒

Vale para toda tag deste repositório, sem exceção e sem desvio.

- A mensagem é **exatamente** `Versão X.Y.Z: <o que muda, numa frase>`, em português, para quem usa:
  `git tag -a v1.4.2 -m "Versão 1.4.2: cards clicáveis e o logo de cada app"`.
- `X.Y.Z` é o número da tag, e nada entre ele e os dois pontos.
- Nunca `[tipo](local): …`: esse formato é do commit de merge (`[merge](local): Versão X.Y.Z`), não
  da tag.

## Regra core: fluxo git 🔒

Vale para todo commit, branch, push e PR deste repositório, sem exceção e sem desvio.

- **Worktree sempre**: nada é salvo na pasta principal do projeto. Todo trabalho nasce em
  `git worktree add ../<repo>-<nome> -b feature/<nome> origin/develop`.
- **100% via PR**: `main` e `develop` não recebem commit, merge nem push direto. Tudo entra por
  pull request com base `develop`; título no mesmo formato do commit, `[tipo](local): Mensagem`.
- **Depois do merge**: apague a worktree e a branch (`git worktree remove`, `git branch -d`).
- **Imposto por código**: `scripts/git/branch-guard.sh` e `scripts/git/commit-msg.mjs`, pelo
  lefthook, bloqueiam o que fugir disso. Nunca use `--no-verify`: se bloquear, corrija a causa.

## Padrão Acerola — REGRA OBRIGATÓRIA

Antes de mexer, carregue a skill certa e siga-a:

| Vai mexer em | Skill |
|---|---|
| tela, componente, cor, fonte, ícone, peça de marca | `acerola-design` |
| nome, pasta, rota, banco, texto de tela, i18n, camada, licença | `acerola-project` |
| commit, branch, PR, issue, workflow, release | `acerola-git` |

- **Tudo que o usuário não vê é em inglês**: pastas, arquivos, rotas, identificadores, chaves,
  tabelas, colunas, modelos, logs e comentários de código.
- **i18n obrigatório**: nenhum texto de tela no código; chave em inglês e aninhada por assunto,
  sem `_`/`-` emendando contexto (`acerola/messages/{pt-br,en}.json`).
- Commit `[tipo](local): Mensagem`; locais em `acerola.config.json` (`commit.scopes`).
- **Só três branches vivas: `main`, `develop` e a de trabalho.** Juntou, apaga (local e remota).
  Outra branch só fica se quem administra pedir de forma específica.
- `node scripts/design/check-design.mjs` e `node scripts/i18n/check-i18n.mjs` precisam passar
  (hooks do Claude, `pre-commit` do lefthook e CI). Exceção de design só com
  `design-allow: <motivo>` na linha.
- Licença MPL-2.0.

## Deste projeto

- O site mora em `acerola/` (SvelteKit estático, servido por Caddy na imagem
  `acerola/.config/docker/`).
- **Marca pela CDN**: fontes, ícone e mascote vêm de `https://cdn.acerola.app/brand/…`
  (`lib/utils/brand.util.ts`). Só os tokens do Tailwind (`src/lib/theme/`) ficam no repositório,
  porque o Tailwind precisa deles no build: cópia exata de `tokens.css`, `theme.css` e
  `components.css` do acerola-brand.
- Idioma em `/pt-br` e `/en` e tema pelos cookies do domínio (`acerola-project` 2.1 e
  `acerola-design` 11.1), com os arquivos do modelo (`reference/locale/`).
- Os apps e seus links vivem em `lib/data/apps.ts`; o texto de cada um, nas mensagens. Docs e
  downloads seguem o que cada app já publica; sem link próprio, o GitHub.
- A tag de release `vX.Y.Z` cria a release do GitHub e publica a imagem em
  `ghcr.io/acerola-labs/acerola` (`site-release.yml`); o deploy é do repo `acerola-labs/acerola-gitops`
  (Argo CD no k3s).

## Desvios do padrão

- **Logo da abertura local**: a `AcerolaSplash` desenha o logo parte por parte, e isso precisa do SVG
  na página; por isso `src/lib/brand/acerola-logo-foreground.svg` é cópia exata do arquivo da marca
  (o resto da marca continua vindo da CDN). Mudou o logo no acerola-brand, copie de novo.
