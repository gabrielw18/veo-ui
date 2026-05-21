# Changesets

Fluxo de versionamento do `@gabrielwasz/veo-ui`.

## Adicionar um changeset (só quando for entrar num release)

```bash
npm run changeset
```

Não é necessário — nem desejável — a cada commit. Acumule micro-tasks e abra **um** changeset quando for publicar.

Escolha o bump:

- **patch** — fixes acumulados, ajustes visuais, docs
- **minor** — novo componente, nova prop, feature de fato
- **major** — reservado para pós-`1.0.0`; em `0.x`, breaking vai no **minor**

## Canal beta (ativo)

Modo pré-release: `/.changeset/pre.json` (`tag: beta`).

- Formato: **`0.MINOR.PATCH-beta.N`** (ex.: `0.5.0-beta.1`)
- O **`N`** é o número da publicação beta (`beta.1`, `beta.2`…) — não confundir com “versão 1” do produto
- **`1.0.0`** só quando sair do beta com API estável
- Instalação: `npm install @gabrielwasz/veo-ui@beta` — **sem tag `latest` até `1.0.0`**

### Micro-tasks vs nova versão

| Situação | O que fazer |
|----------|-------------|
| Fix pequeno, ainda não publicou | Commit normal, **sem** changeset |
| Vários fixes prontos para consumidores | Um changeset **patch** → publica `0.5.0-beta.2` ou `0.5.1-beta.1` |
| Feature nova (componente, API) | Changeset **minor** → `0.6.0-beta.1` |
| Republicar a mesma versão no npm | **Impossível** — npm não sobrescreve versão |

## Release local (com `.env`)

1. Copie o template: `cp .env.example .env`
2. Gere um token em [npmjs.com → Access Tokens](https://www.npmjs.com/settings/~your-username/tokens) (tipo **Publish** ou **Automation**)
3. Cole em `.env`: `NPM_TOKEN=npm_...`
4. Publique: `npm run release`

O `.env` está no `.gitignore` — nunca commite o token. No CI, use o secret **`NPM_TOKEN`** do GitHub.

## Release automático

Push em `master` → workflow **Release** → PR de versão ou publish na tag `beta`.

## Sair do beta (`1.0.0` estável)

```bash
npx changeset pre exit
npm run version:packages
```

Documentação: https://github.com/changesets/changesets
