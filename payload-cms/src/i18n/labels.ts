/**
 * @fileoverview Bilingual labels for the admin panel (UI language, not the content locale).
 *
 * Payload shows a field, collection or global under a label made from its name (`headlineLine1` becomes
 * "Headline Line1") and never translates it. A `{ en, pl }` object is picked by the editor's panel language
 * (`payload-lng`, set by the Medusa SSO), so the Polish panel needs one per name.
 *
 * English stays exactly what Payload generated before (`toWords`, the function Payload itself uses), so the
 * English panel, a directly opened panel included, does not change. Labels are not part of the database schema,
 * the REST contract or `payload-types.ts`: nothing here needs a migration.
 */
import { toWords } from 'payload'

import type { Bilingual } from './text.ts'

export { both, inPanelLanguage, type Bilingual } from './text.ts'

/** Label of a field, block or global named `name`; English is Payload's own generated label. */
export const label = (name: string, pl: string): Bilingual => ({ en: toWords(name), pl })
