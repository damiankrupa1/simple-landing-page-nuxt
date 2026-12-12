/**
 * @fileoverview Panel-language text helpers without a Payload import, so validators and other pure code (and
 * their `node --test` tests) can use them. `labels.ts` re-exports them for the configs.
 */

export type Bilingual = { en: string; pl: string }

/** `{ en, pl }` for text that is not derived from a name (row labels, descriptions, options). */
export const both = (en: string, pl: string): Bilingual => ({ en, pl })

/** What Payload hands to `validate` and to hooks: only the panel language is read. */
export type PanelLanguageSource = { req?: { i18n?: { language?: string } } } | undefined

/** Picks the panel language's text in a place that only gets `req` (validation, hooks); English is the default. */
export const inPanelLanguage = (source: PanelLanguageSource, texts: Bilingual): string =>
  source?.req?.i18n?.language === 'pl' ? texts.pl : texts.en
