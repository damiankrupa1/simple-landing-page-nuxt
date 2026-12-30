import type { GlobalConfig } from 'payload'

import { enforcePublishRole, globalRead, globalReadVersions, globalUpdate } from '../access/globalDrafts'

import { both, label } from '../i18n/labels'
import { globalPreview } from './preview'
import { globalVersions } from './versions'

const linkFields = [
  {
    name: 'label',
    label: label('label', 'Tekst linku'),
    type: 'text' as const,
    localized: true,
    required: true,
  },
  {
    name: 'url',
    label: label('url', 'Adres URL'),
    type: 'text' as const,
    required: true,
  },
]

export const FooterContent: GlobalConfig = {
  slug: 'footer-content',
  label: label('footer-content', 'Stopka'),
  // Drafts: the public read only matches the published document (see access/globalDrafts.ts), staff and the
  // storefront service account can read drafts, editors save drafts, publishers publish.
  access: {
    read: globalRead,
    readVersions: globalReadVersions,
    update: globalUpdate,
  },
  hooks: { beforeValidate: [enforcePublishRole] },
  versions: globalVersions,
  admin: globalPreview('footer-content'),
  fields: [
    {
      name: 'helpLinks',
      label: label('helpLinks', 'Linki pomocy'),
      labels: { singular: both('Help Link', 'Link pomocy'), plural: both('Help Links', 'Linki pomocy') },
      type: 'array',
      fields: linkFields,
    },
    {
      name: 'worldLinks',
      label: label('worldLinks', 'Linki „Świat Fashion”'),
      labels: { singular: both('World Link', 'Link „Świat Fashion”'), plural: both('World Links', 'Linki „Świat Fashion”') },
      type: 'array',
      fields: linkFields,
    },
    {
      name: 'legalLinks',
      label: label('legalLinks', 'Linki prawne'),
      labels: { singular: both('Legal Link', 'Link prawny'), plural: both('Legal Links', 'Linki prawne') },
      type: 'array',
      fields: linkFields,
    },
    {
      name: 'contact',
      label: label('contact', 'Kontakt'),
      type: 'group',
      fields: [
        {
          name: 'email',
          label: label('email', 'E-mail'),
          type: 'text',
        },
        {
          name: 'phone',
          label: label('phone', 'Telefon'),
          type: 'text',
        },
        {
          name: 'hours',
          label: label('hours', 'Godziny pracy'),
          type: 'text',
          localized: true,
        },
      ],
    },
    {
      name: 'social',
      label: label('social', 'Media społecznościowe'),
      type: 'group',
      fields: [
        {
          name: 'handle',
          label: label('handle', 'Nazwa konta (handle)'),
          type: 'text',
        },
      ],
    },
  ],
}
