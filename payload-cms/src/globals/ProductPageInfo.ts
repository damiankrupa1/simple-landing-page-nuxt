import type { GlobalConfig } from 'payload'

import { enforcePublishRole, globalRead, globalReadVersions, globalUpdate } from '../access/globalDrafts'

import { label } from '../i18n/labels'
import { globalPreview } from './preview'
import { globalVersions } from './versions'

export const ProductPageInfo: GlobalConfig = {
  slug: 'product-page-info',
  label: label('product-page-info', 'Informacje na stronie produktu'),
  // Drafts: the public read only matches the published document (see access/globalDrafts.ts), staff and the
  // storefront service account can read drafts, editors save drafts, publishers publish.
  access: {
    read: globalRead,
    readVersions: globalReadVersions,
    update: globalUpdate,
  },
  hooks: { beforeValidate: [enforcePublishRole] },
  versions: globalVersions,
  admin: globalPreview('product-page-info'),
  fields: [
    {
      name: 'freeShipping',
      label: label('freeShipping', 'Darmowa dostawa'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'carriers',
      label: label('carriers', 'Przewoźnicy'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'returns',
      label: label('returns', 'Zwroty'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'priceNote',
      label: label('priceNote', 'Uwaga o cenie'),
      type: 'text',
      localized: true,
    },
    {
      name: 'shippingTime',
      label: label('shippingTime', 'Czas dostawy'),
      type: 'text',
      localized: true,
    },
  ],
}
