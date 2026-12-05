/** True when the page runs inside another page's frame. Cross-origin access to `top` is fine for a comparison. */
export const isFramed = (win: { self: unknown; top: unknown }): boolean => {
  try {
    return win.self !== win.top
  } catch {
    // Reading `top` can throw in sandboxed frames; that only happens when we are framed.
    return true
  }
}

/**
 * In embed mode, hide the account/logout controls, the language controls (including the content locale dropdown)
 * and the link to the dashboard until `data-embed="direct"` is set (the page is not framed and `enableDebug=1`
 * was used, see gate.ts). The background follows the value supplied by the Medusa host, the font matches the
 * Medusa admin's (Inter, declared in src/app/(payload)/custom.scss), and the side menu borrows the Medusa admin's
 * look: its colours (`--embed-*`, values of Medusa's `--fg-subtle`, `--fg-base`, `--fg-muted` and
 * `--bg-subtle-hover` for the light and dark theme the host reports in `data-theme`), weight 500, the hover
 * background and its "sidebar left" icon for the menu toggle (Medusa's SidebarLeft, drawn as a CSS mask).
 *
 * The class names come from @payloadcms/ui 3.92 (`nav__log-out`, `app-header__account`, `unauthorized__button`, `localizer`, `step-nav__home`,
 * `nav__link`, `nav-group__toggle`, `template-default__nav-toggler`, `hamburger`); re-check them when upgrading Payload.
 */
// Medusa's SidebarLeft icon (@medusajs/icons 2.19), as the mask of a box that takes the text colour.
const SIDEBAR_ICON =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='15' height='15' viewBox='0 0 15 15' fill='none'%3E%3Cpath d='M12.167 1.75H2.833c-.982 0-1.777.824-1.777 1.84v7.82c0 1.016.795 1.84 1.777 1.84h9.334c.982 0 1.777-.824 1.777-1.84V3.59c0-1.016-.796-1.84-1.777-1.84M3.9 4.5v6' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")"

const MENU = 'html[data-embed="frame"]'
const TOGGLE = `${MENU} .template-default__nav-toggler .hamburger`

export const EMBED_HIDE_CSS =
  'html:not([data-embed="direct"]) :is(.nav__log-out,.app-header__account,.unauthorized__button){display:none!important}' +
  'html:not([data-embed="direct"]) .app-header :is([aria-label*="language" i],[aria-label*="język" i],[title*="language" i],[title*="język" i]){display:none!important}' +
  // The content locale dropdown and the breadcrumb's link to the dashboard: the host picks the language and the
  // pages are reached from the Medusa side menu.
  'html:not([data-embed="direct"]) :is(.localizer,.step-nav__home){display:none!important}' +
  'html[data-embed="frame"]{background-color:var(--payload-host-background,var(--theme-bg));font-family:Inter,sans-serif;--font-body:Inter,sans-serif;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}' +
  'html[data-embed="frame"] body{background-color:var(--payload-host-background,var(--theme-bg));font-family:inherit}' +
  'html[data-embed="frame"] .template-default__wrap{box-sizing:border-box;width:100%;min-width:0;max-width:none}' +
  'html[data-embed="frame"] .template-default__wrap>:not(.app-header){box-sizing:border-box;width:100%;max-width:none}' +
  // Side menu in the Medusa admin's look: colours per theme, weight 500, Medusa's hover background.
  `${MENU}{--embed-fg-subtle:rgba(82,82,91,1);--embed-fg-base:rgba(24,24,27,1);--embed-fg-muted:rgba(113,113,122,1);--embed-hover:rgba(244,244,245,1)}` +
  `${MENU}[data-theme="dark"]{--embed-fg-subtle:rgba(161,161,170,1);--embed-fg-base:rgba(244,244,245,1);--embed-hover:rgba(33,33,36,1)}` +
  `${MENU} :is(.nav__link,.nav-group__toggle){color:var(--embed-fg-subtle);font-weight:500;transition:color .15s,background-color .15s}` +
  `${MENU} .nav__link{border-radius:6px;padding-inline-start:8px;margin-inline-start:-8px}` +
  `${MENU} a.nav__link:is(:hover,:focus-visible){background-color:var(--embed-hover);text-decoration:none}` +
  // The current page is a div with an indicator, not a link.
  `${MENU} :is(.nav__link:is(:hover,:focus-visible),.nav__link:has(.nav__link-indicator),.nav-group__toggle:is(:hover,:focus-visible)){color:var(--embed-fg-base);font-weight:500}` +
  `${MENU} .nav-group__toggle:is(:hover,:focus-visible) .stroke{stroke:var(--embed-fg-base)}` +
  // The menu toggle: Medusa's icon in its muted colour, no frame, the same hover background as the menu items.
  `${TOGGLE}{display:flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border-radius:6px;background-color:transparent;box-shadow:none;color:var(--embed-fg-muted)}` +
  `${TOGGLE}:hover{background-color:var(--embed-hover);box-shadow:none}` +
  `${TOGGLE} :is(.hamburger__open-icon,.hamburger__close-icon){width:15px;height:15px}` +
  `${TOGGLE} :is(.hamburger__open-icon,.hamburger__close-icon)>*{display:none}` +
  `${TOGGLE} :is(.hamburger__open-icon,.hamburger__close-icon)::before{content:"";display:block;width:15px;height:15px;background-color:currentColor;-webkit-mask:${SIDEBAR_ICON} center/contain no-repeat;mask:${SIDEBAR_ICON} center/contain no-repeat}` +
  // Framed or not yet known: login, inactivity and unauthorized pages are replaced by a status message.
  'html:not([data-embed="direct"]) .template-minimal__wrap{visibility:hidden}'

export type EmbedScreen =
  | { kind: 'renew'; reason: 'expired' | 'logout' | 'inactivity' }
  | { kind: 'denied' }
  | { kind: 'managed-account' }

/**
 * Which "no Payload login form here" screen a framed page must show for the current admin path:
 * the login form and the logout pages mean the Payload session is gone (the host ends the Medusa session and
 * shows the Medusa login), the unauthorized page means the user has no role.
 */
export const screenForPath = (pathname: string): EmbedScreen | null => {
  const path = pathname.replace(/\/+$/, '')
  if (path === '/admin/logout-inactivity') return { kind: 'renew', reason: 'inactivity' }
  if (path === '/admin/logout') return { kind: 'renew', reason: 'logout' }
  if (path === '/admin/login' || path === '/admin/forgot' || path === '/admin/create-first-user') {
    return { kind: 'renew', reason: 'expired' }
  }
  if (path === '/admin/unauthorized') return { kind: 'denied' }
  if (path === '/admin/account') return { kind: 'managed-account' }
  return null
}
