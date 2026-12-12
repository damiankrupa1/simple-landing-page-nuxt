import type { GlobalConfig } from 'payload'

import { enforcePublishRole, globalRead, globalReadVersions, globalUpdate } from '../access/globalDrafts'

import { both, label } from '../i18n/labels'
import { globalPreview } from './preview'
import { globalVersions } from './versions'

export const CategoryTiles: GlobalConfig = {
  slug: 'category-tiles',
  label: label('category-tiles', 'Kafelki kategorii'),
  // Drafts: the public read only matches the published document (see access/globalDrafts.ts), staff and the
  // storefront service account can read drafts, editors save drafts, publishers publish.
  access: {
    read: globalRead,
    readVersions: globalReadVersions,
    update: globalUpdate,
  },
  hooks: { beforeValidate: [enforcePublishRole] },
  versions: globalVersions,
  admin: globalPreview('category-tiles'),
  fields: [
    {
      name: 'eyebrow',
      label: label('eyebrow', 'Nadtytuł'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'heading',
      label: label('heading', 'Nagłówek'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'description',
      label: label('description', 'Opis'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'cards',
      label: label('cards', 'Kafelki'),
      labels: { singular: both('Card', 'Kafelek'), plural: both('Cards', 'Kafelki') },
      type: 'array',
      required: true,
      fields: [
        {
          name: 'title',
          label: label('title', 'Tytuł'),
          type: 'text',
          localized: true,
          required: true,
        },
        {
          name: 'subtitle',
          label: label('subtitle', 'Podtytuł'),
          type: 'text',
          localized: true,
          required: true,
        },
        {
          name: 'categoryHandle',
          label: label('categoryHandle', 'Handle kategorii (Medusa)'),
          type: 'text',
          required: true,
        },
        {
          name: 'image',
          label: label('image', 'Obraz'),
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
  ],
}
