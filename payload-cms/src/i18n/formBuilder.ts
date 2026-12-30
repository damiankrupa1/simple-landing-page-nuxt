/**
 * @fileoverview Polish texts for what `@payloadcms/plugin-form-builder` does not translate itself.
 *
 * The plugin ships its own `pl` table and merges it into `i18n.translations` for every language we enable, so the
 * form editor (field types, "Submit button label", "Confirmation message", e-mail fields) is already Polish. Left
 * over: the two collections' names, a few labels the plugin writes as plain English (the `emails` list, the
 * submission's data rows) and a handful of its Polish table entries that are wrong or read as machine
 * translations. Those are set here, through the plugin's own overrides, without touching its field names.
 */
import type { CollectionConfig, Config, Field } from 'payload'

import { both, type Bilingual } from './text.ts'

type FieldTexts = { label: Bilingual; labels?: { singular: Bilingual; plural: Bilingual } }

/**
 * Sets `label` (and row `labels`) on the fields called by these names, at any depth: groups, rows, arrays and the
 * blocks of a blocks field. Only names are matched, nothing else about the field changes (no schema impact).
 */
export const relabel = (fields: Field[], texts: Record<string, FieldTexts>): Field[] =>
  fields.map((field) => {
    let next: Field = field
    if ('name' in field && field.name in texts) next = { ...field, ...texts[field.name] } as Field
    if ('fields' in next && Array.isArray(next.fields)) {
      next = { ...next, fields: relabel(next.fields, texts) } as Field
    }
    if (next.type === 'blocks') {
      next = {
        ...next,
        blocks: next.blocks.map((block) =>
          typeof block === 'object' ? { ...block, fields: relabel(block.fields, texts) } : block,
        ),
      }
    }
    return next
  })

export const formLabels: CollectionConfig['labels'] = {
  singular: both('Form', 'Formularz'),
  plural: both('Forms', 'Formularze'),
}

export const formSubmissionLabels: CollectionConfig['labels'] = {
  singular: both('Form Submission', 'Zgłoszenie formularza'),
  plural: both('Form Submissions', 'Zgłoszenia formularzy'),
}

/** The form's `emails` list and the static message block's text, which the plugin labels in English only. */
export const formFieldTexts: Record<string, FieldTexts> = {
  emails: {
    label: both('Emails', 'Wiadomości e-mail'),
    labels: {
      singular: both('Email', 'Wiadomość e-mail'),
      plural: both('Emails', 'Wiadomości e-mail'),
    },
  },
  message: { label: both('Message', 'Wiadomość') },
}

/** A submission's linked form and the answers (`submissionData`), labelled in English only by the plugin. */
export const submissionFieldTexts: Record<string, FieldTexts> = {
  form: { label: both('Form', 'Formularz') },
  submissionData: {
    label: both('Submission Data', 'Dane zgłoszenia'),
    labels: {
      singular: both('Submission Datum', 'Odpowiedź'),
      plural: both('Submission Data', 'Odpowiedzi'),
    },
  },
  field: { label: both('Field', 'Pole') },
  value: { label: both('Value', 'Wartość') },
}

/**
 * Entries of the plugin's Polish table replaced by clearer wording (`plugin-form-builder:<key>`). Everything else
 * stays as the plugin ships it. Merged over the plugin's table, our values win.
 */
export const formBuilderPlOverrides = {
  countryPlural: 'Pola kraju',
  numberSingular: 'Liczba',
  redirect: 'Przekierowanie',
  selectOptions: 'Opcje listy',
  selectPlural: 'Pola listy wyboru',
  selectSingular: 'Lista wyboru',
  statePlural: 'Pola województwa / stanu',
  stateSingular: 'Województwo / stan',
}

// The plugin's namespace is not part of Payload's typed translation keys, hence the cast.
export const formBuilderTranslations = {
  pl: { 'plugin-form-builder': formBuilderPlOverrides },
} as unknown as NonNullable<Config['i18n']>['translations']
