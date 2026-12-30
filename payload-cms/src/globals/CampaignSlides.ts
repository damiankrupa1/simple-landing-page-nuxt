import type { GlobalConfig } from 'payload'

import { enforcePublishRole, globalRead, globalReadVersions, globalUpdate } from '../access/globalDrafts'

import { both, label } from '../i18n/labels'
import { globalPreview } from './preview'
import { globalVersions } from './versions'

const localizedText = (name: string, pl: string) => ({
  name,
  label: label(name, pl),
  type: 'text' as const,
  localized: true,
  required: true,
})

export const CampaignSlides: GlobalConfig = {
  slug: 'campaign-slides',
  label: label('campaign-slides', 'Slajdy kampanii'),
  // Drafts: the public read only matches the published document (see access/globalDrafts.ts), staff and the
  // storefront service account can read drafts, editors save drafts, publishers publish.
  access: {
    read: globalRead,
    readVersions: globalReadVersions,
    update: globalUpdate,
  },
  hooks: { beforeValidate: [enforcePublishRole] },
  versions: globalVersions,
  admin: globalPreview('campaign-slides'),
  fields: [
    {
      name: 'slides',
      label: label('slides', 'Slajdy'),
      labels: { singular: both('Slide', 'Slajd'), plural: both('Slides', 'Slajdy') },
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        localizedText('seasonLabel', 'Etykieta sezonu'),
        localizedText('editionLabel', 'Etykieta edycji'),
        localizedText('headlineLine1', 'Nagłówek, wiersz 1'),
        localizedText('headlineLine2', 'Nagłówek, wiersz 2'),
        localizedText('description', 'Opis'),
        localizedText('shopCtaLabel', 'Tekst przycisku „Kup”'),
        localizedText('secondaryCtaLabel', 'Tekst przycisku dodatkowego'),
        localizedText('tagline', 'Hasło'),
        localizedText('captionEyebrow', 'Podpis zdjęcia: nadtytuł'),
        localizedText('captionHeadline', 'Podpis zdjęcia: nagłówek'),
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
