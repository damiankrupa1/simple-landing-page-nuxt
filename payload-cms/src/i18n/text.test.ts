import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { both, inPanelLanguage } from './text.ts'

const texts = both('Hello', 'Cześć')

describe('inPanelLanguage', () => {
  it('uses the panel language of the request', () => {
    assert.equal(inPanelLanguage({ req: { i18n: { language: 'pl' } } }, texts), 'Cześć')
    assert.equal(inPanelLanguage({ req: { i18n: { language: 'en' } } }, texts), 'Hello')
  })

  it('falls back to English without a request or for another language', () => {
    assert.equal(inPanelLanguage(undefined, texts), 'Hello')
    assert.equal(inPanelLanguage({ req: {} }, texts), 'Hello')
    assert.equal(inPanelLanguage({ req: { i18n: { language: 'de' } } }, texts), 'Hello')
  })
})
