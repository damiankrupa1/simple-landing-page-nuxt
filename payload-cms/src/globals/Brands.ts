import type { GlobalConfig } from 'payload'

import { enforcePublishRole, globalRead, globalReadVersions, globalUpdate } from '../access/globalDrafts'

import { validateStringArray } from './validators'
import { label } from '../i18n/labels'
import { globalPreview } from './preview'
import { globalVersions } from './versions'

export const Brands: GlobalConfig = {
  slug: 'brands',
  label: label('brands', 'Marki'),
  // Drafts: the public read only matches the published document (see access/globalDrafts.ts), staff and the
  // storefront service account can read drafts, editors save drafts, publishers publish.
  access: {
    read: globalRead,
    readVersions: globalReadVersions,
    update: globalUpdate,
  },
  hooks: { beforeValidate: [enforcePublishRole] },
  versions: globalVersions,
  admin: globalPreview('brands'),
  fields: [
    {
      name: 'eyebrow',
      label: label('eyebrow', 'Nadtytuł'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'viewAllLabel',
      label: label('viewAllLabel', 'Tekst linku „Zobacz wszystkie”'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'viewAllUrl',
      label: label('viewAllUrl', 'Adres URL linku „Zobacz wszystkie”'),
      type: 'text',
      required: true,
    },
    {
      name: 'otherBrands',
      label: label('otherBrands', 'Pozostałe marki'),
      type: 'json',
      required: true,
      defaultValue: [],
      validate: validateStringArray,
      admin: {
        description: {
          en: 'Enter a JSON array of brand names.',
          pl: 'Wpisz tablicę JSON z nazwami marek.',
        },
      },
    },
  ],
}
