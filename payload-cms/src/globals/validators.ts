import { both, inPanelLanguage, type PanelLanguageSource } from '../i18n/text.ts'

// Messages follow the editor's panel language (`options.req.i18n.language`, Payload passes `req` to `validate`);
// without it (a plain call, API clients) they are English.

export const validateStringArray = (value: unknown, options?: PanelLanguageSource) => {
  if (!Array.isArray(value) || !value.every((item) => typeof item === 'string')) {
    return inPanelLanguage(
      options,
      both('Enter a JSON array containing only text values.', 'Wpisz tablicę JSON zawierającą tylko wartości tekstowe.'),
    )
  }

  return true
}

/**
 * Size guide rows: every row needs a size and exactly one value per column. `columnCount` comes from the
 * sibling `columns` array; while it is unknown (nothing to compare with) only the row shape is checked.
 */
export const validateSizeGuideRows = (rows: unknown, columnCount: number | undefined, options?: PanelLanguageSource) => {
  if (!Array.isArray(rows)) return true

  for (const [index, row] of rows.entries()) {
    const values = (row as { values?: unknown } | null)?.values
    if (!Array.isArray(values)) continue // the `values` field reports its own shape errors
    if (columnCount !== undefined && values.length !== columnCount) {
      return inPanelLanguage(
        options,
        both(
          `Row ${index + 1} has ${values.length} value(s) but the table has ${columnCount} column(s).`,
          `Wiersz ${index + 1}: liczba wartości (${values.length}) różni się od liczby kolumn tabeli (${columnCount}).`,
        ),
      )
    }
  }

  return true
}

/** Anchor of an information page section: it is the `id` of the heading, so a letter first, then letters, digits, `-`. */
export const validateAnchor = (value: unknown, options?: PanelLanguageSource) =>
  typeof value === 'string' && /^[A-Za-z][A-Za-z0-9-]*$/.test(value)
    ? true
    : inPanelLanguage(
        options,
        both(
          'Use letters, digits and "-", starting with a letter (for example "delivery").',
          'Użyj liter, cyfr i znaku „-”, zaczynając od litery (na przykład „delivery”).',
        ),
      )

/** A link to another page of the store: a path relative to the country (`/store`, `/#studio-story`), never an external URL. */
export const validateStorePath = (value: unknown, options?: PanelLanguageSource) =>
  typeof value === 'string' && /^\/(?!\/)\S*$/.test(value)
    ? true
    : inPanelLanguage(
        options,
        both(
          'Enter a path inside the store that starts with "/" (for example /store).',
          'Wpisz ścieżkę wewnątrz sklepu, zaczynającą się od „/” (na przykład /store).',
        ),
      )

/** Section anchors must be unique on a page, or two headings would share an `id` and the table of contents breaks. */
export const validateUniqueAnchors = (sections: unknown, options?: PanelLanguageSource) => {
  if (!Array.isArray(sections)) return true

  const seen = new Set<string>()
  for (const section of sections) {
    const anchor = (section as { anchor?: unknown } | null)?.anchor
    if (typeof anchor !== 'string' || anchor === '') continue // the `anchor` field reports its own errors
    if (seen.has(anchor)) {
      return inPanelLanguage(
        options,
        both(
          `Two sections use the anchor "${anchor}". Anchors must be unique on a page.`,
          `Dwa rozdziały używają identyfikatora „${anchor}”. Identyfikatory muszą być unikalne na stronie.`,
        ),
      )
    }
    seen.add(anchor)
  }

  return true
}
