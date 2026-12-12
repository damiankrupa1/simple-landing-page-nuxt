---
name: payload-medusa-integration
description: Contract between this Payload CMS and the Medusa admin (repo medusaDemo) - single sign-on endpoint, iframe embedding, cookies, shared S3 bucket. Use when touching src/endpoints/medusaSso.ts, src/middleware.ts, Users auth cookies, S3 settings, or when debugging the embedded CMS page.
---

# Payload <-> Medusa integration

Medusa admin (`medusaDemo`, `apps/backend`) embeds this Payload admin in an iframe on its `/app/cms` page. Only the Payload side lives here; Medusa owns the token minting (`GET /admin/payload-sso` -> `{ url }`, `src/utils/payload-sso.ts`, env `PAYLOAD_PUBLIC_URL`, `PAYLOAD_SSO_SECRET`).

## SSO contract (do not change one side alone)

- Endpoint: `GET /api/users/sso/medusa?token=<jwt>` (`src/endpoints/medusaSso.ts`, registered on the `users` collection).
- Token (contract v2): HS256 signed with the shared secret (`MEDUSA_SSO_SECRET` here = `PAYLOAD_SSO_SECRET` in Medusa), `iss: medusa-admin`, `aud: payload`, lifetime at most 120 s, claims `exp`, `iat`, `jti` (single use, recorded in the hidden `sso-token-uses` collection), `sub` (stable Medusa user id), `email`, `name` (optional), `role` (`none|viewer|editor|publisher|admin`; missing or unknown = `none`), `redirect` (optional path under `/admin`, anything else becomes `/admin`) and `lng` (optional `en|pl`, sets the `payload-lng` cookie).
- Accounts: matched by `medusaUserId` (= `sub`) first; an unlinked account with the same email is linked once and keeps working; an account linked to another id or an email owned by another account is a 409 (never merged, never taken over). Medusa owns identity: email, name and role are overwritten at every sign-in and read-only in Payload. Role `none` is a 403 that also stores `none` on the linked account and ends its sessions.
- Result: 302 to `redirect` with the Payload auth cookie. New accounts get `ssoManaged: true`, a random password and the token role.
- Errors: 503 secret not configured, 400 token missing, 401 invalid/expired/too long/already used/missing claims, 403 role none, 409 account conflict. Every failure is explicit; never fall back to an unauthenticated session.
- Session revocation (server to server): `POST /api/users/sso/revoke` with `Authorization: Bearer <jwt>`, HS256 with the same secret, `iss: medusa-admin`, `aud: payload-session`, claims `sub`, `jti` (single use), `action` (`logout` ends the sessions; `revoke` also sets the role to `none`), lifetime at most 120 s. 200 `{revoked: true|false}` (an unknown `sub` is `false`), 401 for a missing/invalid/replayed token, 503 when the secret is missing. Medusa calls it on logout, on session expiry and when a user is deleted, disabled or loses the role.
- Deploy order: Medusa v2 tokens are a superset of v1 (an old Payload ignores the extra claims), so deploy Medusa first. A v1 token (no `sub`/`jti`) is rejected by this Payload.
- Minting a test token (run inside `payload-cms/`, where `jose` is installed; secret from the environment, not from files you print):

  ```bash
  node -e "import('jose').then(async({SignJWT})=>{const k=new TextEncoder().encode(process.env.MEDUSA_SSO_SECRET);console.log(await new SignJWT({email:'dev@example.com',name:'Dev',role:'editor',lng:'en'}).setProtectedHeader({alg:'HS256'}).setIssuer('medusa-admin').setAudience('payload').setSubject('user_dev').setJti(crypto.randomUUID()).setIssuedAt().setExpirationTime('60s').sign(k))})"
  ```

## Admin language (issue #16)

- `payload.config.ts` has `i18n: { supportedLanguages: { en, pl }, fallbackLanguage: 'en' }` (`@payloadcms/translations/languages/en|pl`, direct dependency pinned to 3.92.0 like the other `@payloadcms` packages). Payload picks the panel language from the `payload-lng` cookie, then `Accept-Language`, then the fallback; an unsupported value falls back to English (to the next source, for a bad cookie).
- Medusa sets it through the `lng` claim: the SSO 302 carries `Set-Cookie: payload-lng=<en|pl>` with the session cookie's flags (`SameSite`, `Secure`, domain). A missing, unknown or differently cased value (`xx`, `PL`) sets no cookie and the sign-in still succeeds. A language change while the page is open goes through the `locale:changed` message (cookie + refresh); a new `lng` in the SSO URL only applies on the next SSO.
- Our own admin texts: field/collection descriptions and labels are `{ en, pl }` objects; embed screens in `EmbedProvider.tsx` read `<html lang>` (Payload sets it to the active admin language). New admin-facing text needs both languages. Not translated: collection/global names and the form-builder plugin's collection labels, developer-facing API errors and logs.
- The content locale (`localization`, en/pl selector in the editor) is a separate concept and is deliberately NOT tied to `lng`: an editor of Polish copy may use the English panel and vice versa; the selector keeps the user's own choice (stored in Payload preferences).

## Roles and access (default deny)

`users.role` is `none | viewer | editor | publisher | admin`, owned by Medusa (`user.metadata.payload_role` -> token `role`) and helpers live in `src/access/roles.ts` (`atLeast(min)`, `isAdmin`, `normalizeRole`). `users.access.admin` needs at least `viewer`, so `none` lands on `/admin/unauthorized`. Globals: drafts on; `read` is public but only matches the published document (staff and the `service-users` API key account read drafts), `update` editor+, publishing, unpublishing and restoring versions publisher+ (`src/access/globalDrafts.ts`). `pages`/`media`: create/update editor+, delete admin. `forms`: read public, writes editor+, delete admin; `form-submissions`: create public (newsletter), read editor+, delete admin. `users`: admin sees/changes everyone, others only themselves; linked accounts have read-only email/name/role and cannot sign in with a password (`beforeLogin`), so a Medusa logout or removal always ends their access. In an empty database the first account becomes admin. New collections must declare their own access, never rely on Payload's "any logged-in user" default.

## Iframe embedding

- `src/middleware.ts` sends `Content-Security-Policy: frame-ancestors 'self' <origins>` where the origins come from `MEDUSA_ADMIN_URLS` (comma separated) plus the legacy `MEDUSA_ADMIN_URL` (`src/embed/config.ts`; invalid entries are skipped); do not widen it to `*`. It does not depend on `PAYLOAD_EMBEDDED`.
- Embed mode: `PAYLOAD_EMBEDDED=true` (read at runtime and passed to the client as props by `EmbedProvider`, so no rebuild; a restart is enough). With the flag on, server-rendered CSS (`src/embed/frame.ts`) hides the user icon (`.app-header__account`), the nav logout icon (`.nav__log-out`) and the unauthorized view's logout button until the page proves it is not framed (`window.self === window.top` sets `data-embed="direct"`), so a direct visit to `/admin` keeps its logout. `admin.autoRefresh` is on with the flag, so the "stay logged in?" modal (which has a log out button) never appears. A hard load of `/admin/logout` with `Sec-Fetch-Dest: iframe` is redirected to `/admin`. The REST `POST /api/users/logout` is deliberately not blocked: it cannot tell a frame (fetches send `Sec-Fetch-Dest: empty`), and a logout in the frame ends up as `session:expired` for the host anyway. Re-check the three CSS class names when upgrading Payload.
- **Standalone lock and debug** (`src/embed/gate.ts`, `src/middleware.ts`): with the flag on, a top-level document load of `/admin...` (`Sec-Fetch-Dest: document`) is a 403 page with a link to the first Medusa admin origin, unless the URL has `?enableDebug=1` (exactly `1`); the middleware then sets the session cookie `payload-embed-debug=1` so later loads pass, and the page runs as it did before the flag (account, logout, language, dashboard link visible). The iframe (`Sec-Fetch-Dest: iframe`), soft navigations and REST calls (`empty`) are never blocked. A browser that sends no `Sec-Fetch-Dest` gets the same decision on the client (`EmbedProvider`, mode `blocked`: a full-page message). It guards the entry point, not access: authentication and the access rules apply as before, and any non-browser client can send any header.
- **Language in the frame**: the content locale dropdown (`.localizer`) and the breadcrumb's dashboard link (`.step-nav__home`) are hidden. On `hello` and `locale:changed` the frame also stores the host's language as the Payload `locale` preference (`POST /api/payload-preferences/locale`) and, when the URL carries `?locale=`, replaces it, so the content language follows the Medusa admin's. The side effect is that an editor cannot edit the other language's content from the frame without changing the Medusa language (or using `enableDebug=1`).
- **Users tab**: `users.admin.hidden` shows the collection (nav and routes) only to accounts whose e-mail is in `PAYLOAD_SUPER_ADMIN_EMAILS`; access rules are unchanged, so the account page and relationships keep working.
- Cookies (`src/collections/Users.ts`): `PAYLOAD_COOKIE_SAMESITE=None` (implies `Secure`) is required while Payload and Medusa are on different registrable domains, which is the case for two `*.up.railway.app` hosts. The real fix is sibling subdomains of one domain plus `PAYLOAD_COOKIE_DOMAIN`, where `Lax` works. It is a workaround: browsers that block third-party cookies can still break it.
- Session length: `auth.tokenExpiration` in `Users.ts` is 10 h, the default `sessionOptions.ttl` of the Medusa admin (framework 2.19.0, `rolling: false`, so Medusa's session ends 10 h after login whatever the activity). Keep the two in step if Medusa's `ttl` is ever changed. The clocks start at different moments (Payload at the SSO, Medusa at the login), so equal numbers do not end both sessions together: that needs the host to call the revoke endpoint when the Medusa session ends. Until it does, a Payload session can outlive the Medusa one.
- `PAYLOAD_PUBLIC_SERVER_URL` must equal Payload's public origin or the CSRF allowlist rejects cookie-authenticated browser requests.
- Known gap: when the Payload session expires inside the iframe the Payload login screen shows instead of refreshing SSO from Medusa (tracked in `damiankrupa1/medusaDemo` issue #19).

## postMessage bridge (frame <-> Medusa host), protocol v1

Implemented in `src/embed/protocol.ts` (hand-written validation, tested) and `src/components/embed/EmbedProvider.tsx`; active only when `PAYLOAD_EMBEDDED=true` and the page is framed. Envelope `{ ns: "payload-embed", v: 1, type, id?, payload }`, at most 2 KB, paths only `^/admin(/|$)` (no scheme, `//` or backslash), no tokens. The frame accepts a message only if `event.origin` is in the allow-list (`MEDUSA_ADMIN_URLS`) AND `event.source === window.parent`; unknown namespace/version/type/shape is ignored. The frame never uses `targetOrigin: "*"`: until the host answers `hello` it posts to each allow-listed origin.

- Frame -> host: `ready {path, locale}`, `nav:changed {path, search}`, `session:expired {reason: expired|logout|inactivity}` (login, logout or inactivity page reached: the host ends the Medusa session and shows the Medusa login; the frame shows "Renewing your session..." and never the Payload form), `access:denied {path}` (role none, `/admin/unauthorized`), `resize {height}` (defined, not sent yet).
- Host -> frame: `hello {lng}` (handshake, frame answers `ready`), `nav:goto {path}`, `locale:changed {lng}` (sets `payload-lng` cookie and refreshes), `session:logout` (POST `/api/users/logout`, then login page), `session:keepalive` (POST `/api/users/refresh-token` in place, no iframe remount; a failure is reported as `session:expired`).
- Host duties (Medusa side): handshake, validate `event.origin` and `event.source === iframe.contentWindow`, call the revoke endpoint on logout, remount with a new token only when the session is really gone.

## Chrome and the single-use SSO URL

`withPayload` adds `Critical-CH` to every response; the first time a Chrome profile sees an origin it discards the response and repeats the request. For the single-use SSO token that repeat is a replay (401) and the session cookie of the first response is lost. `next.config.mjs` therefore sends an empty `Critical-CH` for `/api/users/sso/medusa` only. Verified with headless Chrome (before the fix: 302 then 401; after: one request, `/admin` loads).

## Drafts and storefront preview (nuxtMedusa#53)

The 10 Globals have drafts. Roles: `editor` saves drafts (`POST /api/globals/<slug>?draft=true`), `publisher`+ publishes, unpublishes and restores versions. Anonymous reads (with or without `?draft=true`) return only the published document, or `{}` while nothing is published. Publishing publishes both locales at once.

**Entry link** (built by Payload in `src/preview/previewUrl.ts`; shown as Live Preview pane and Preview button on each Global; needs `STOREFRONT_URL` and `PREVIEW_SECRET`, hidden without them):

`GET {STOREFRONT_URL}/api/preview?token=<JWT>&locale=<en|pl>&path=/&global=<slug>`

- Token: HS256 with `PREVIEW_SECRET` (the storefront needs the same value), `iss: payload-cms`, `aud: storefront-preview`, claims `sub` (Payload user id), `global`, `locale`, `iat`/`exp` quantized to the hour (valid 1 to 2 h; the URL must stay identical between renders or the admin reloads the iframe). It only proves that a signed-in editor asked for the preview. Invalid or expired: the storefront answers 401 and must not fall back to drafts.
- `path` is `/` for the home page Globals and the page's own route for the information pages (`info-*`, `globalPreview(slug, path)`, letters, digits, `-`, `_`, `/` only). The storefront redirects to the localized path and keeps preview mode (a cookie needs `SameSite=None; Secure` because the frame is cross-site).

**Draft data** (storefront server only, never the browser): `GET {PAYLOAD}/api/globals/<slug>?locale=<l>&depth=<n>&draft=true` with `Authorization: service-users API-Key <key>`; same shape as the public contract plus `_status`. The key is a `service-users` document (created by an admin, no password, no role); its only extra permission is reading draft Globals (no versions, no writes, no other collection). Preview responses must be `private, no-store` and bypass the storefront proxy cache. Residual: Payload's built-in `payload-locked-documents` and `payload-preferences` accept any signed-in account, the service account included (lock metadata only; Payload does not let a config override them).

**Frames and messages**: the preview iframe sits inside the Payload admin, which sits inside the Medusa admin, so the storefront's `frame-ancestors` must list the Payload origin and the Medusa admin origin (browsers check every ancestor). Inside the iframe the storefront must send `window.parent.postMessage({ type: 'payload-live-preview', ready: true }, <Payload origin>)`; Payload sends nothing until it sees that. After every save, Save draft or publish Payload posts `{ type: 'payload-document-event' }` (no data) to the iframe and the storefront refetches the draft (reload model). Accept messages only when `event.origin` equals the Payload origin. Payload also posts `payload-live-preview` data messages (`data`, `globalSlug`, `locale`); the reload model ignores them. So the preview follows the form only through autosave (#41): the Globals autosave the draft 1 s after the last edit (`GLOBAL_AUTOSAVE_INTERVAL_MS` in `src/globals/versions.ts`), each autosave sends `payload-document-event`, and the storefront refetches. With autosave off, unsaved edits never reach the preview. "Save draft" stays visible (`showSaveDraftButton`).

The Preview button opens the same link in a new tab: no nested frames and first-party cookies, for browsers that block third-party cookies.

## Shared S3 bucket

Medusa (`@medusajs/file-s3`) and Payload can use one bucket with the same `S3_*` variables. Medusa writes `name-<ULID>.ext` at the bucket root with no prefix; keep Payload on `S3_PREFIX=payload`. Do not change the prefix once files exist (stored `url`s point at the old location), and do not add a prefix to Medusa. `S3_FILE_URL` is the public URL of the bucket and is the same for both; for Railway Buckets use `S3_REGION=auto`.

## Changing the contract

Update both repos and this skill together; verify with a minted token against a local Payload (`run-locally`) and, after deploy, with the real Medusa page. Report what was and was not tested on the deployed pair.
