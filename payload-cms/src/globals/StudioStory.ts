import type { GlobalConfig } from 'payload'

import { enforcePublishRole, globalRead, globalReadVersions, globalUpdate } from '../access/globalDrafts'

import { validateStringArray } from './validators'
import { label } from '../i18n/labels'
import { globalPreview } from './preview'
import { globalVersions } from './versions'

export const StudioStory: GlobalConfig = {
  slug: 'studio-story',
  label: label('studio-story', 'Historia pracowni'),
  // Drafts: the public read only matches the published document (see access/globalDrafts.ts), staff and the
  // storefront service account can read drafts, editors save drafts, publishers publish.
  access: {
    read: globalRead,
    readVersions: globalReadVersions,
    update: globalUpdate,
  },
  hooks: { beforeValidate: [enforcePublishRole] },
  versions: globalVersions,
  admin: globalPreview('studio-story'),
  fields: [
    {
      name: 'eyebrow',
      label: label('eyebrow', 'Nadtytuł'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'headlineLine1',
      label: label('headlineLine1', 'Nagłówek, wiersz 1'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'headlineLine2',
      label: label('headlineLine2', 'Nagłówek, wiersz 2'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'paragraph1',
      label: label('paragraph1', 'Akapit 1'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'paragraph2',
      label: label('paragraph2', 'Akapit 2'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'values',
      label: label('values', 'Wartości'),
      type: 'json',
      localized: true,
      required: true,
      defaultValue: [],
      validate: validateStringArray,
      admin: {
        description: {
          en: 'Enter a JSON array of short value markers.',
          pl: 'Wpisz tablicę JSON z krótkimi hasłami wartości.',
        },
      },
    },
    {
      name: 'signatureLabel',
      label: label('signatureLabel', 'Podpis (etykieta)'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'signatureTagline',
      label: label('signatureTagline', 'Podpis (hasło)'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'collectionLinkLabel',
      label: label('collectionLinkLabel', 'Tekst linku do kolekcji'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'collectionUrl',
      label: label('collectionUrl', 'Adres URL kolekcji'),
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
}
