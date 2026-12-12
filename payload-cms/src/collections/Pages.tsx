/**
 * @fileoverview Pages collection configuration for Payload CMS
 * @module Pages
 */

import type { CollectionConfig } from 'payload'

import { atLeast, isAdmin } from '../access/roles'
import { ContentBlock } from '../blocks/ContentBlock'
import { HeroBlock } from '../blocks/HeroBlock'
import { NewsletterFormBlock } from '../blocks/NewsletterFormBlock'
import { both, label } from '../i18n/labels'

/**
 * Pages collection configuration
 * Defines the structure and fields for pages in Payload CMS
 *
 * @type {CollectionConfig}
 * @property {string} slug - Unique identifier for the collection
 * @property {Array<Object>} fields - Field definitions for the collection
 * @property {Object} fields.title - Text field for page title
 * @property {Object} fields.slug - Text field for page URL slug
 * @property {Object} fields.layout - Blocks field for page layout components
 */
const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: both('Page', 'Strona'), plural: both('Pages', 'Strony') },
  admin: {
    livePreview: {
      url: ({ data }) => {
        return `${process.env.FRONTEND_URL}/${data.slug}`
      },
    },
  },
  access: {
    read: () => true,
    create: atLeast('editor'),
    update: atLeast('editor'),
    delete: isAdmin,
  },
  fields: [
    {
      name: 'title',
      label: label('title', 'Tytuł'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'slug',
      label: label('slug', 'Slug (adres strony)'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'layout',
      label: label('layout', 'Układ strony'),
      labels: { singular: both('Layout', 'Blok'), plural: both('Layouts', 'Bloki') },
      type: 'blocks',
      localized: true,
      required: true,
      blocks: [HeroBlock, ContentBlock, NewsletterFormBlock],
    },
  ],
}

export default Pages
