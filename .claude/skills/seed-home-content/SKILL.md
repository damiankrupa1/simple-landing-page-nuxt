---
name: seed-home-content
description: Fill Payload with the home page content and images the nuxtMedusa storefront used to show from its static i18n fallback (10 Globals, 10 images, en + pl), pinned in this repo, and the storefront-side follow-ups that live outside this repo. Use when the CMS is empty, when seeding a new Payload instance, or when the storefront renders no home sections.
---

# Seed the storefront home content

The storefront (`nuxtMedusa`) reads these Globals from Payload (`/api/globals/<slug>?locale=&depth=`) and, since its commit `0a06534`, has no static fallback: a section whose Global is empty is not rendered. `scripts/seed-home.ts` fills Payload with the content the storefront showed from that fallback. The contract is in `payload-backend-todo`.

The seed depends on nothing outside this repo (issue #33). The content is pinned in `payload-cms/scripts/seed-data/home/`: `en.json` and `pl.json` (the storefront's i18n files at nuxtMedusa `8041e7f`, the parent of `0a06534`, cut down to the keys the script reads: `app.header.nav`, `app.footer`, `app.newsletter`, `pages.home`) and `images/*.jpg` (the ten files of `public/images/home/`, 1.5 MB). The "Shop the look" product handles are a constant in the script. To change the seeded copy, edit those files; do not re-read the storefront.

Covered: `navigation`, `footer-content`, `campaign-slides`, `category-tiles`, `shop-the-look`, `brands`, `studio-story`, `journal-section`, `size-guide`, `product-page-info`, plus ten `media` documents (alt text in `en` and `pl`) and the Newsletter form. The size guide and product page info (issue #28) are written in `scripts/seed-home.ts` itself (a size table with made-up measurements and the reassurance texts, en + pl). Not covered: "New arrivals" (comes from Medusa) and any page that does not exist yet; every link is `/store`.

## Run

From `payload-cms/` with Node >= 22.13, `DATABASE_URL` and `PAYLOAD_SECRET` set (no other variable is needed):

```bash
pnpm seed:home
```

- It is idempotent: images are matched by filename and reused, Globals are overwritten with the same content. Re-running after an edit in the admin **overwrites the editor's changes** in those Globals, including unpublished drafts (the seed publishes: it passes `_status: 'published'`, because on a fresh database a save without a status would stay `draft` and the public API would return nothing). Both locales are published together. On an instance whose owner has edited the content (production: the footer link URLs and the English contact e-mail differ from the seed) do not re-run it.
- `{title}` and `{'@'}` placeholders from the i18n files are resolved to the final text (`Fashion`, `@`), since Payload content is not a template.
- Array rows are shared between locales: the `pl` pass must reuse the row ids from the `en` pass or the English values are lost. The script does this; keep it when editing.

### Against a local database

Start Postgres (`docker compose up -d postgres`), export `DATABASE_URL=postgresql://postgres:postgres@localhost:5432/payload` and `PAYLOAD_SECRET`, run `pnpm migrate`, then the command above. Files go to `payload-cms/media` unless `S3_*` is set.

### Against production

Writes the production database and bucket, so it needs the owner's go-ahead for that run.

1. The database must already have the migrations, including `*_globals`: check `payload_migrations` first (read-only). Without it the script fails on missing tables.
2. Load the production variables into the shell without printing them (the repo ignores `payload-cms/.env.prod`): `set -a; . ./.env.prod; set +a`. `DATABASE_URL` must be the public Railway URL and `S3_*` must match the service, including `S3_PREFIX` and `S3_FILE_URL`.
3. `SEED_CONFIRM=yes pnpm seed:home`. Without `SEED_CONFIRM=yes` the script refuses to run against a non-localhost database.
4. Verify with the public API: `/api/globals/<slug>?locale=pl&depth=1` returns 200 with populated `image.url`, and the image URLs open.

## Information pages

`pnpm seed:info-pages` (still reads the storefront with `SEED_SOURCE` / `SEED_REF`, plus the `SEED_CONFIRM` rule; it has not been pinned like `seed:home`) fills the ten `info-*` Globals from `INFO_PAGES` and `pages.<id>.*` (nuxtMedusa#118). Unlike `seed:home` it skips a page that already has content, so re-running never replaces the owner's edits; `SEED_OVERWRITE=yes` does. The contract is in `payload-backend-todo`.

## Storefront follow-ups (outside this repo, not done here)

Record, do not apply from this repo:

- The storefront needs `NUXT_PUBLIC_PAYLOAD_URL` set to the Payload public origin (Vercel project env), otherwise it never calls Payload.
- Image `url`s point at `S3_FILE_URL` (the bucket host), but `nuxt.config.ts` only allow-lists the hostname of `NUXT_PUBLIC_PAYLOAD_URL` in `image.domains`. Bucket images still render, but `NuxtImg` serves them unoptimized. Fix on the storefront side: add the bucket host to `image.domains`. Alternative with no storefront change: unset `S3_FILE_URL` in Payload so files are served through Payload (`/api/media/file/...`), at the cost of load on Payload.
- Home routes may be cached (`routeRules`/CDN), so new content can take a while to show.
- The storefront has no static fallback any more (removed in `0a06534`): until Payload is seeded and reachable the home sections are not rendered.
