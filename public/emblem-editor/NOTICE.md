# BO2 Emblem Editor (self-hosted)

Vendored from [505e06b2/Black-Ops-2-Emblem-Editor](https://github.com/505e06b2/Black-Ops-2-Emblem-Editor)
(`docs/` tree), licensed **MIT-0** — see `LICENSE.txt`.

Original author: Jake (505e06b2). Courtesy credit kept even though MIT-0 does not require attribution.

## Serving

Static files are served at `/emblem-editor/` via Next.js `public/`.
Deep-link SAVE codes with `?load=<code>`.

## Updating from upstream

```bash
git clone --depth 1 https://github.com/505e06b2/Black-Ops-2-Emblem-Editor.git /tmp/bo2-emblem-src
rsync -a --delete /tmp/bo2-emblem-src/Black-Ops-2-Emblem-Editor/docs/ public/emblem-editor/
cp /tmp/bo2-emblem-src/Black-Ops-2-Emblem-Editor/license.txt public/emblem-editor/LICENSE.txt
# Re-apply <base href="/emblem-editor/"> in index.html if missing
```
