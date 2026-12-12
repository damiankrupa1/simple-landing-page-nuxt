import type { GlobalConfig } from 'payload'

import { enforcePublishRole, globalRead, globalReadVersions, globalUpdate } from '../access/globalDrafts'

import { both, label } from '../i18n/labels'
import { globalPreview } from './preview'
import { globalVersions } from './versions'

export const JournalSection: GlobalConfig = {
  slug: 'journal-section',
  label: label('journal-section', 'Sekcja dziennika'),
  // Drafts: the public read only matches the published document (see access/globalDrafts.ts), staff and the
  // storefront service account can read drafts, editors save drafts, publishers publish.
  access: {
    read: globalRead,
    readVersions: globalReadVersions,
    update: globalUpdate,
  },
  hooks: { beforeValidate: [enforcePublishRole] },
  versions: globalVersions,
  admin: globalPreview('journal-section'),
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
      name: 'articles',
      label: label('articles', 'Artykuły'),
      labels: { singular: both('Article', 'Artykuł'), plural: both('Articles', 'Artykuły') },
      type: 'array',
      minRows: 3,
      maxRows: 3,
      required: true,
      fields: [
        {
          name: 'category',
          label: label('category', 'Kategoria'),
          type: 'text',
          localized: true,
          required: true,
        },
        {
          name: 'readingTime',
          label: label('readingTime', 'Czas czytania'),
          type: 'text',
          localized: true,
          required: true,
        },
        {
          name: 'title',
          label: label('title', 'Tytuł'),
          type: 'text',
          localized: true,
          required: true,
        },
        {
          name: 'summary',
          label: label('summary', 'Streszczenie'),
          type: 'text',
          localized: true,
          required: true,
        },
        {
          name: 'image',
          label: label('image', 'Obraz'),
          type: 'upload',
          relationTo: 'media',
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
