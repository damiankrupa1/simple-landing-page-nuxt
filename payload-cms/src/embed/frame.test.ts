import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { EMBED_HIDE_CSS, isFramed, screenForPath } from './frame.ts'

describe('isFramed', () => {
  it('is false for the top window and true inside a frame', () => {
    const top = {}
    assert.equal(isFramed({ self: top, top }), false)
    assert.equal(isFramed({ self: {}, top }), true)
  })

  it('treats a throwing top as framed', () => {
    const win = {
      self: {},
      get top(): unknown {
        throw new Error('blocked')
      },
    }
    assert.equal(isFramed(win), true)
  })
})

describe('EMBED_HIDE_CSS', () => {
  it('hides the account icon, the logout icon and the unauthorized logout button', () => {
    for (const selector of ['.nav__log-out', '.app-header__account', '.unauthorized__button']) {
      assert.ok(EMBED_HIDE_CSS.includes(selector), selector)
    }
    assert.ok(EMBED_HIDE_CSS.includes('html:not([data-embed="direct"])'))
    assert.ok(EMBED_HIDE_CSS.includes('[aria-label*="language" i]'))
    assert.ok(EMBED_HIDE_CSS.includes('.localizer'))
    assert.ok(EMBED_HIDE_CSS.includes('.step-nav__home'))
    assert.ok(EMBED_HIDE_CSS.includes('--payload-host-background'))
    assert.ok(EMBED_HIDE_CSS.includes('--font-body:Inter,sans-serif'))
    assert.ok(EMBED_HIDE_CSS.includes('-webkit-font-smoothing:antialiased'))
    assert.ok(EMBED_HIDE_CSS.includes('.template-default__wrap>:not(.app-header)'))
  })

  it('gives the side menu the Medusa admin look', () => {
    assert.ok(EMBED_HIDE_CSS.includes('--embed-fg-subtle:rgba(82,82,91,1)'))
    assert.ok(EMBED_HIDE_CSS.includes('[data-theme="dark"]{--embed-fg-subtle:rgba(161,161,170,1)'))
    assert.ok(EMBED_HIDE_CSS.includes('--embed-hover:rgba(33,33,36,1)'))
    assert.ok(EMBED_HIDE_CSS.includes('font-weight:500'))
    assert.ok(EMBED_HIDE_CSS.includes('.nav__link:has(.nav__link-indicator)'))
    assert.ok(EMBED_HIDE_CSS.includes('a.nav__link:is(:hover,:focus-visible){background-color:var(--embed-hover)'))
    assert.ok(EMBED_HIDE_CSS.includes('.template-default__nav-toggler .hamburger'))
    assert.ok(EMBED_HIDE_CSS.includes('M12.167 1.75H2.833'))
  })
})

describe('screenForPath', () => {
  it('maps the pages that would show a Payload login or logout to the renewing screen', () => {
    assert.deepEqual(screenForPath('/admin/login'), { kind: 'renew', reason: 'expired' })
    assert.deepEqual(screenForPath('/admin/logout-inactivity'), { kind: 'renew', reason: 'inactivity' })
    assert.deepEqual(screenForPath('/admin/logout/'), { kind: 'renew', reason: 'logout' })
  })

  it('maps unauthorized and the managed account page to their embed screens', () => {
    assert.deepEqual(screenForPath('/admin/unauthorized'), { kind: 'denied' })
    assert.deepEqual(screenForPath('/admin/account'), { kind: 'managed-account' })
  })

  it('leaves normal admin pages alone', () => {
    assert.equal(screenForPath('/admin'), null)
    assert.equal(screenForPath('/admin/globals/navigation'), null)
  })
})
