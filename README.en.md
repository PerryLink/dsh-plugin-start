<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-plugin-start-hero-en-dark.webp">
  <img src="docs/assets/dsh-plugin-start-hero-en-light.webp" width="100%" alt="dsh-plugin-start: one command writes a spec-correct skeleton — package.json, cordis.patch.yml, index.js, README.md, .gitignore and a copied LICENSE under my-plugin/, plus client.js with --client, then a created /abs/path/my-plugin receipt · exit 0">
</picture>

# dsh-plugin-start

**One command scaffolds a DeepSeek Harness plugin skeleton with the current manifest shape.**

No dependency install, no host boot, no publish — it just writes `package.json`, `cordis.patch.yml`, `index.js`, and optionally `client.js` into the target directory, shaped to the current spec.

[Install](#three-step-setup) · [Configuration](#configuration) · [FAQ](#faq) · [简体中文](README.md) · [English](README.en.md) · [Español](README.es.md) · [Português](README.pt.md) · [हिन्दी](README.hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![npm](https://img.shields.io/npm/v/dsh-plugin-start?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-start)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-start/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-start/actions/workflows/test.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D20-339933?style=flat-square&labelColor=2B3245)](#development)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-plugin-start?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-start/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-plugin-start?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-start)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-start)

```sh
npx dsh-plugin-start new my-plugin
# or install globally and use the short command
npm i -g dsh-plugin-start
dsh-start new my-plugin
```

</div>

<sub>Community tool, not affiliated with DeepSeek. Canonical repository: <https://github.com/PerryLink/dsh-plugin-start> (Gitee is a mirror).</sub>

<!-- automd:npm-downloads -->
> npm total downloads: **3,883** (2026-11-02 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-start); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## What it is

`dsh-plugin-start` is a zero-dependency Node CLI: give it a package name and it writes a minimal but current DeepSeek Harness plugin skeleton into the target directory — `package.json` (with `dsh.manifestVersion`, `dsh.bundle.patch`, `engines.dsh`, and the host-enforced `peerDependencies["@deepseek-ai/dsh"]`), `cordis.patch.yml`, an `index.js` with a `ctx.effect` dispose shape, plus `README.md`, `LICENSE`, and `.gitignore`; add `--client` for a `client.js` and a `./client` export.

It only generates: it does not install dependencies, run a host, or publish, and it never claims your plugin is ready. Run `npx -y dsh-standards@1.6.12 check . --scope entry --entry-claim static --no-exec --host-version 0.2.2-rc.3` for a read-only static check, then `npm pack --dry-run` and `dsh plugin --profile demo add .` for packaging and an install smoke — that is where the skeleton starts proving itself.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-plugin-start-flow-v5-dark.svg">
  <img src="docs/assets/dsh-plugin-start-flow-v5-light.svg" width="100%" alt="dsh-plugin-start hopper: argv passes three admission gates (argument parsing, package-name regex, target directory), each able to print one reason and exit 1; past them writeFileSync emits the base six files, --client adds client.js plus three package.json rewrites, and both lanes land on one receipt">
</picture>

## Three-step setup


![dsh-plugin-start: real terminal run](docs/assets/dsh-plugin-start-demo.gif)

*Animated replay of a real run in this repository (2026-11-21).*

1. **Install** (pick one):

   ```sh
   # no install needed — run the latest published version
   npx dsh-plugin-start new my-plugin
   # or install globally and use dsh-start
   npm i -g dsh-plugin-start
   dsh-start new my-plugin
   ```

   The CLI itself requires Node.js `>=20` (zero dependencies); the generated skeleton declares `engines.node: ">=24.9.0"`, because the 0.2.2 DSH line requires Node `>=24.9.0`.

2. **Generate the skeleton** (`--dir` changes the target, `--client` adds the browser half):

   ```sh
   dsh-start new my-plugin --dir ./plugins/my-plugin --client --yes
   ```

   Without `--dir` the target is `./my-plugin`; `--yes` is a non-interactive marker kept for scripts — this tool never prompts.

3. **Verify** (the generator only guarantees file shape; checks are what count):

   ```sh
   cd my-plugin
   npx -y dsh-standards@1.6.12 check . --scope entry --entry-claim static --no-exec --host-version 0.2.2-rc.3
   npm pack --dry-run
   dsh plugin --profile demo add .
   ```

   On success it prints `created <absolute path>` plus the list of written files and exits `0`; bad arguments or an unwritable directory exit `1` with the specific reason.

**Uninstall**: `npm uninstall -g dsh-plugin-start` (nothing to uninstall when using `npx`).

## Core capabilities

- **Complete skeleton in one command** — writes `package.json`, `cordis.patch.yml`, `index.js`, `README.md`, `LICENSE`, and `.gitignore`; `--client` additionally writes `client.js`.
- **Host-spec fields filled in** — manifest version, bundle patch path, `engines.dsh`, and `peerDependencies` come from one generator, so you cannot forget a field copied from an old template.
- **Clean dispose shape** — `apply(ctx)` wraps resources in `ctx.effect(() => () => {})`, so stop and hot-reload can unwind them.
- **Optional browser half** — `--client` writes `client.js` and updates `exports["./client"]`, `files`, and `dsh.client.platform = "web"` together; the `cordis.patch.yml` row keeps the bare package name as `name` (a relative name such as `./index.js` is not attached to the browser half).
- **Pure file generation, no network, no prompts** — no dependency fetch, no registry access, no global state; files are written once and failures end in a non-zero exit code.

### Commands

| Command | Effect |
|---|---|
| `dsh-start new <name>` | Generate the skeleton in `./<name>`; the target must not exist or must be empty |
| `dsh-start new <name> --dir <dir>` | Choose the target directory (`-d` is equivalent) |
| `dsh-start new <name> --client` | Also generate `client.js` and the `./client` export |
| `dsh-start --help` · `-h` | Print usage, options, and the generated-file list |
| `dsh-start --version` · `-v` | Print the version (read from this package's `package.json`) |

### Generated files

| File | Key content |
|---|---|
| `package.json` | `version: "0.1.0"`, `type: "module"`, `engines.node: ">=24.9.0"`, `engines.dsh: ">=0.4.0-alpha.1 <0.3.0"`, `dsh.manifestVersion: 1`, `dsh.bundle.patch: "./cordis.patch.yml"`, `dsh.capabilities` / `dsh.labels` as empty arrays |
| `cordis.patch.yml` | One `insert` row whose `name` is the bare package name `<name>` (not `./index.js`); that row is also what lets the host attach the browser half, and a bundle-smoke G4 precondition |
| `index.js` | Exports `name`, `inject = []`, and `apply(ctx)`; resources live inside `ctx.effect` |
| `client.js` | Only with `--client`: exports `name` and an empty `apply()` |
| `README.md` | Declaration notes, next commands, and a publish checklist for the generated plugin |
| `LICENSE` | A copy of this repository's full Apache-2.0 text |
| `.gitignore` | `node_modules/`, `dist/`, `*.log`, `.DS_Store` |

## Configuration

`dsh-plugin-start` has no config file, environment variables, or persistent state; every behavior comes from command-line arguments.

Common arguments:

| Argument | Default | Meaning |
|---|---|---|
| `--dir <dir>` / `-d` | `./<name>` | Target directory; created if missing, rejected if present and non-empty |
| `--client` | off | Adds the browser half: `client.js`, `./client` export, `dsh.client.platform: "web"` |
| `--yes` / `-y` | off | Non-interactive marker; the tool never prompts, the flag exists for script consistency |
| `--help` / `-h` | — | Print help and exit `0` |
| `--version` / `-v` | — | Print the version and exit `0` |

<details>
<summary>Full argument table, name rules, and exit codes</summary>

| Argument | Default | Meaning |
|---|---|---|
| `new` | required | Subcommand; it is the only one today |
| `<name>` | required | Plugin package name, must match `^[a-z0-9][a-z0-9-]*$`: lowercase letters, digits, hyphens, starting with a letter or digit |
| `--dir <dir>` / `-d` | `./<name>` | Target directory; relative paths resolve against the current working directory, created recursively |
| `--client` | off | Also writes `client.js` and adds `exports["./client"]`, `files[]`, and `dsh.client.platform` |
| `--yes` / `-y` | off | Non-interactive marker; parsed but changes no behavior |
| `--help` / `-h` | off | Print `usage()` and exit `0` |
| `--version` / `-v` | off | Print this package's version and exit `0` |

Exit codes:

| Exit code | Situation |
|---|---|
| `0` | Generation succeeded, or `--help` / `--version` |
| `1` | Missing name, unknown option, extra argument, invalid name, non-empty target, or write failure |

Declarations the generator hard-codes into `package.json` (edit the generated file when you need to change them):

| Field | Value |
|---|---|
| `dsh.manifestVersion` | `1` |
| `dsh.bundle.patch` | `./cordis.patch.yml` |
| `dsh.capabilities` | `[]` (explicitly "uses none") |
| `dsh.labels` | `[]` |
| `engines.dsh` | `>=0.4.0-alpha.1 <0.3.0` |
| `peerDependencies["@deepseek-ai/dsh"]` | `>=0.2.2-0 <0.3.0` |
| `dsh.client.platform` | `"web"` (only with `--client`) |

</details>

## FAQ

<details>
<summary>Can I install and use the generated plugin right away?</summary>

Not yet. The generator only makes the file shape correct; it does not install dependencies, run a host, or verify plugin behavior. The generated README lists the path forward: add `repository`, `homepage`, and the `dsh-plugin` topic, run the static ENTRY check above and `npm pack --dry-run`, then install the checkout into a throwaway profile and start the host once; only then talk about publishing. The skeleton is a start, not a certification or a host-install result.

</details>

<details>
<summary>What happens if the target directory already exists?</summary>

Missing means it is created recursively; existing but empty means it can be written into; existing and non-empty aborts with `target directory is not empty: <absolute path>` and exit code `1`. There is no `--force` or overwrite switch today — pick another name or empty the directory first.

</details>

<details>
<summary>Does it install dependencies, start a host, or publish for me?</summary>

No to all three. It is a pure file generator: no network requests, no child processes, no npm registry contact, no global config writes. Generation is synchronous and exits as soon as the files are written; the static check and the install smoke are always run by you, explicitly.

</details>

<details>
<summary>What exactly does <code>--client</code> add?</summary>

Three things: a new `client.js` (exports `name` and an empty `apply()`), `"./client": "./client.js"` under `package.json.exports`, `client.js` in `files[]`, and `dsh.client = { platform: "web" }`. Without the flag, `exports["./client"]` stays absent.

</details>

<details>
<summary>Why are capabilities and labels empty arrays?</summary>

An empty array explicitly says "this plugin uses none of them", which is harder to misread than a missing field. Add what the code actually uses later: `ctx.fs` needs `fs:read` (plus `fs:write` for writes), `ctx.tools.register` needs `tools:register`; calling an API without its declaration turns the checker's hint into a failure. `package.json` is JSON, so it cannot carry comments — the fields are the only declaration surface.

</details>

<details>
<summary>Any restrictions on the package name?</summary>

Only `^[a-z0-9][a-z0-9-]*$` is accepted: lowercase letters, digits, and hyphens, starting with a letter or digit. Uppercase, underscores, and `@scope/name` are rejected with `invalid package name`. The generator never rewrites the name for you.

</details>

## Known limitations

- **It generates, it does not verify.** Template fields and files are guaranteed present, but nothing guarantees the generated plugin loads, passes checks, or is usable in any way; `npx -y dsh-standards@1.6.12 check . --scope entry --entry-claim static --no-exec --host-version 0.2.2-rc.3` is the first real gate. It covers the static part of ENTRY only and is not a runtime or install result; C-2 is judged only because the command passes `--host-version` (without one it is NA, not a pass).
- **Not a certification, audit, or endorsement.** A successful generation does not mean official approval, market listing, or a successful host install — each of those needs separate evidence and process.
- **The version range is hard-coded.** Generated `engines.dsh` and `peerDependencies` are fixed at `>=0.4.0-alpha.1 <0.3.0`; when the host spec moves, edit the generated `package.json` by hand or wait for a new release of this tool.
- **No overwrite mode.** A non-empty target is rejected; there is no `--force`, merge, or backup. Deal with the old directory before regenerating.
- **Narrow name rule.** Scoped names, uppercase, and underscores are unsupported by design, so the manifest stays directly publishable.
- **No tests, CI, or publish config generated.** The output is the minimum a plugin needs to run; tests, workflows, and npm credentials are yours to add.
- **Apache-2.0 only.** `LICENSE` is copied verbatim from this repository; there is no license option.
- **No interactivity.** No questions, confirmations, or wizard; `--yes` is only a placeholder flag for scripts.

## Development

```sh
git clone https://github.com/PerryLink/dsh-plugin-start.git
cd dsh-plugin-start
npm test                                  # node --test test/*.test.js
node bin/dsh-start.js --help              # run the CLI locally
node bin/dsh-start.js new demo --dir ../demo --yes
python scripts/gen-readme-assets.py       # regenerate the hero and diagram pair in docs/assets
```

No build step and no runtime dependencies: `bin/dsh-start.js` calls `src/start.js` directly, and the tests use `node:test` to cover three branches in temp directories (default skeleton, `--client`, non-empty target rejection). The asset script needs Python plus Pillow and probes for a system CJK font; when none is found it exits instead of drawing tofu boxes. The heroes are rendered as zh / en WebP pairs; the structure diagram carries command and field tokens only, so all five README languages share the same SVG pair.

Topics: `dsh`, `dsh-plugin`, `deepseek-harness`, `scaffold`, `starter`

## Family and credits

This project is part of the [PerryLink](https://github.com/PerryLink) family of DeepSeek Harness tools and plugins (all Apache-2.0). If this generator saves you from hand-copying a template, **give it a star** — it unlocks nothing, but it helps the next person who needs a skeleton find it.

## License

[LICENSE](LICENSE) (Apache License 2.0) © 2026 dsh-plugin-start contributors

<p align="center"><sub>Apache-2.0 · Community tool, not affiliated with DeepSeek.</sub></p>

## Toolchain and upstream (facts, 2026-11)

- This tool is the scaffolder entry of the toolchain: generated output includes the `dsh-standards` ENTRY check and an advisory CI snippet.
- Upstream: `dsh-plugin-hub` main includes a version-aware npm metadata check ([`4f3a560`](https://github.com/dshplugin/dsh-plugin-hub/commit/4f3a560), 2026-11-09); scope is install-time npm metadata only; it does not run ENTRY and is not an endorsement.
