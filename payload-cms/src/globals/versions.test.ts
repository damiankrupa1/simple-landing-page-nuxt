import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { getAutosaveInterval, hasAutosaveEnabled, hasDraftValidationEnabled, hasDraftsEnabled } from 'payload/shared'

import { globalVersions } from './versions.ts'

// #41: the storefront's Live Preview refetches the saved draft on `payload-document-event`, which Payload posts
// only after a save. Edits reach the preview only while autosave is on.
describe('globalVersions', () => {
  const global = { versions: globalVersions }

  it('autosaves drafts, so edits reach the Live Preview without "Save draft"', () => {
    assert.ok(hasDraftsEnabled(global))
    assert.ok(hasAutosaveEnabled(global))
  })

  it('saves soon after the editor stops typing', () => {
    const interval = getAutosaveInterval(global)
    assert.ok(interval > 0 && interval <= 1000, `autosave interval ${interval} ms`)
  })

  it('keeps the "Save draft" button and saves incomplete drafts', () => {
    assert.equal(globalVersions.drafts.autosave.showSaveDraftButton, true)
    assert.equal(hasDraftValidationEnabled(global), false)
  })

  it('keeps the version history short', () => {
    assert.equal(globalVersions.max, 30)
  })
})
