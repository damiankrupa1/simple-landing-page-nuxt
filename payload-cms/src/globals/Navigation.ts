import type { GlobalConfig } from 'payload'

import { enforcePublishRole, globalRead, globalReadVersions, globalUpdate } from '../access/globalDrafts'

import { both, label } from '../i18n/labels'
import { globalPreview } from './preview'
import { globalVersions } from './versions'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: label('navigation', 'Nawigacja'),
  // Drafts: the public read only matches the published document (see access/globalDrafts.ts), staff and the
  // storefront service account can read drafts, editors save drafts, publishers publish.
  access: {
    read: globalRead,
    readVersions: globalReadVersions,
    update: globalUpdate,
  },
  hooks: { beforeValidate: [enforcePublishRole] },
  versions: globalVersions,
  admin: globalPreview('navigation'),
  fields: [
    {
      name: 'primaryNav',
      label: label('primaryNav', 'Menu główne'),
      labels: { singular: both('Primary Nav', 'Link menu'), plural: both('Primary Navs', 'Linki menu') },
      type: 'array',
      required: true,
      fields: [
        {
          name: 'label',
          label: label('label', 'Tekst linku'),
          type: 'text',
          localized: true,
          required: true,
        },
        {
          name: 'url',
          label: label('url', 'Adres URL'),
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}
