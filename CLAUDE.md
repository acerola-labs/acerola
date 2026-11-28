# Acerola — regras do projeto

O hub da marca em acerola.app: a ideia do Acerola, os apps (reader, sync, brand), as docs, os
downloads e o código de cada um, e as ideias do que vem depois.

## Regra core: mensagem de tag 🔒

Vale para toda tag deste repositório, sem exceção e sem desvio (nem em "Desvios do padrão").

- Tag sempre anotada, com a mensagem **exatamente** `Versão X.Y.Z: <o que a versão traz, numa frase>`:
  `git tag -a v1.4.2 -m "Versão 1.4.2: cards clicáveis e o logo de cada app"`.
- `X.Y.Z` é o número da própria tag, sem prefixo: `docs/prod/v1.2.1` → `Versão 1.2.1: …`.
- Nada entre o número e os dois pontos: `Versão 1.2.1 das docs: …` está errado.
- Depois dos dois pontos, uma frase em português, para quem usa, em minúscula e sem ponto final.
- Nunca formato de commit (`[merge](local): …`), lista de commits, parágrafo ou corpo extra.
- Antes do push, esta conferência não pode listar nenhuma tag:
  `git for-each-ref refs/tags --format='%(refname:short)|%(contents:subject)' | grep -vE '\|Versão [0-9]+\.[0-9]+\.[0-9]+: '`
- Tag fora do padrão se corrige reescrevendo só a mensagem, no mesmo commit, e em todo projeto
  com o mesmo erro, não só no que você mexeu.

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

- O site mora em `acerola/` (SvelteKit estático, servido por Caddy no hetzner pelo Komodo,
  `.komodo/`).
- **Marca pela CDN**: fontes, ícone e mascote vêm de `https://cdn.acerola.app/brand/…`
  (`lib/utils/brand.util.ts`). Só os tokens do Tailwind (`src/lib/theme/`) ficam no repositório,
  porque o Tailwind precisa deles no build: cópia exata de `tokens.css`, `theme.css` e
  `components.css` do acerola-brand.
- Idioma em `/pt-br` e `/en` e tema pelos cookies do domínio (`acerola-project` 2.1 e
  `acerola-design` 11.1), com os arquivos do modelo (`reference/locale/`).
- Os apps e seus links vivem em `lib/data/apps.ts`; o texto de cada um, nas mensagens. Docs e
  downloads seguem o que cada app já publica; sem link próprio, o GitHub.
- O merge da release na `main` publica pelo Komodo (webhook da Procedure); a tag cria a release do
  GitHub (`site-release.yml`). No GitHub, os dois webhooks do Komodo: Sync e Procedure.

## Desvios do padrão

Nenhum.
