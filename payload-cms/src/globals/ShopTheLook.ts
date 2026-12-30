import type { GlobalConfig } from 'payload'

import { enforcePublishRole, globalRead, globalReadVersions, globalUpdate } from '../access/globalDrafts'

import { validateStringArray } from './validators'
import { label } from '../i18n/labels'
import { globalPreview } from './preview'
import { globalVersions } from './versions'

const localizedText = (name: string, pl: string) => ({
  name,
  label: label(name, pl),
  type: 'text' as const,
  localized: true,
  required: true,
})

export const ShopTheLook: GlobalConfig = {
  slug: 'shop-the-look',
  label: label('shop-the-look', 'Kup stylizację (Shop the look)'),
  // Drafts: the public read only matches the published document (see access/globalDrafts.ts), staff and the
  // storefront service account can read drafts, editors save drafts, publishers publish.
  access: {
    read: globalRead,
    readVersions: globalReadVersions,
    update: globalUpdate,
  },
  hooks: { beforeValidate: [enforcePublishRole] },
  versions: globalVersions,
  admin: globalPreview('shop-the-look'),
  fields: [
    localizedText('eyebrow', 'Nadtytuł'),
    localizedText('headlineLine1', 'Nagłówek, wiersz 1'),
    localizedText('headlineLine2', 'Nagłówek, wiersz 2'),
    localizedText('description', 'Opis'),
    localizedText('captionLabel', 'Etykieta podpisu'),
    localizedText('bottomTagline', 'Hasło na dole'),
    localizedText('shopSetCtaLabel', 'Tekst przycisku „Kup zestaw”'),
    localizedText('totalLabel', 'Etykieta sumy'),
    localizedText('sizeHint', 'Wskazówka o rozmiarze'),
    {
      name: 'productHandles',
      label: label('productHandles', 'Handle produktów (Medusa)'),
      type: 'json',
      required: true,
      defaultValue: [],
      validate: validateStringArray,
      admin: {
        description: {
          en: 'Enter a JSON array of Medusa product handles.',
          pl: 'Wpisz tablicę JSON z handle produktów Medusy.',
        },
      },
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
