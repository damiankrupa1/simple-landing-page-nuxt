import type { GlobalConfig } from 'payload'

import { enforcePublishRole, globalRead, globalReadVersions, globalUpdate } from '../access/globalDrafts'

import { both, label } from '../i18n/labels'
import type { PanelLanguageSource } from '../i18n/text.ts'
import { globalPreview } from './preview'
import { validateSizeGuideRows, validateStringArray } from './validators'
import { globalVersions } from './versions'

export const SizeGuide: GlobalConfig = {
  slug: 'size-guide',
  label: label('size-guide', 'Poradnik rozmiarów'),
  // Drafts: the public read only matches the published document (see access/globalDrafts.ts), staff and the
  // storefront service account can read drafts, editors save drafts, publishers publish.
  access: {
    read: globalRead,
    readVersions: globalReadVersions,
    update: globalUpdate,
  },
  hooks: { beforeValidate: [enforcePublishRole] },
  versions: globalVersions,
  admin: globalPreview('size-guide'),
  fields: [
    {
      name: 'title',
      label: label('title', 'Tytuł'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'intro',
      label: label('intro', 'Wstęp'),
      type: 'text',
      localized: true,
      admin: {
        description: both('Optional: how to measure.', 'Opcjonalnie: jak mierzyć.'),
      },
    },
    {
      name: 'columns',
      label: label('columns', 'Kolumny'),
      labels: { singular: both('Column', 'Nagłówek kolumny'), plural: both('Columns', 'Nagłówki kolumn') },
      type: 'array',
      required: true,
      admin: {
        description: both(
          'Measurement columns. State the unit in the label, for example "Chest (cm)".',
          'Kolumny pomiarów. Podaj jednostkę w nazwie, na przykład „Obwód klatki piersiowej (cm)”.',
        ),
      },
      fields: [
        {
          name: 'label',
          label: label('label', 'Nazwa kolumny'),
          type: 'text',
          localized: true,
          required: true,
        },
      ],
    },
    {
      name: 'rows',
      label: label('rows', 'Wiersze'),
      labels: { singular: both('Row', 'Wiersz'), plural: both('Rows', 'Wiersze') },
      type: 'array',
      required: true,
      admin: {
        description: both(
          'One row per size, with one value for each column, in the same order as the columns.',
          'Jeden wiersz na rozmiar, z jedną wartością dla każdej kolumny, w tej samej kolejności co kolumny.',
        ),
      },
      validate: (value: unknown, options: { data: { columns?: unknown } } & NonNullable<PanelLanguageSource>) =>
        validateSizeGuideRows(
          value,
          Array.isArray(options.data?.columns) ? options.data.columns.length : undefined,
          options,
        ),
      fields: [
        {
          name: 'size',
          label: label('size', 'Rozmiar'),
          type: 'text',
          required: true,
          admin: {
            description: both(
              'Must match the size option value in Medusa (XS, S, M, ...).',
              'Musi odpowiadać wartości opcji rozmiaru w Medusie (XS, S, M, ...).',
            ),
          },
        },
        {
          name: 'values',
          label: label('values', 'Wartości'),
          type: 'json',
          required: true,
          defaultValue: [],
          validate: validateStringArray,
          admin: {
            description: both(
              'Enter a JSON array of text values, one per column, for example ["88-92", "72-76"].',
              'Wpisz tablicę JSON z wartościami tekstowymi, po jednej na kolumnę, na przykład ["88-92", "72-76"].',
            ),
          },
        },
      ],
    },
  ],
}
