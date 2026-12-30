/**
 * @fileoverview Newsletter form block configuration for Payload CMS
 * @module NewsletterFormBlock
 */

import type { Block } from 'payload'

import { both, label } from '../i18n/labels'

/**
 * Newsletter form block configuration
 * Defines the structure and fields for the newsletter form block in Payload CMS
 *
 * @type {Block}
 * @property {string} slug - Unique identifier for the block type
 * @property {Array<Object>} fields - Field definitions for the block
 */
export const NewsletterFormBlock: Block = {
  slug: 'newsletter-form',
  labels: {
    singular: both('Newsletter Form', 'Formularz newslettera'),
    plural: both('Newsletter Forms', 'Formularze newslettera'),
  },
  fields: [
    {
      name: 'heading',
      label: label('heading', 'Nagłówek'),
      type: 'text',
      localized: true,
      required: false,
    },
    {
      name: 'form',
      label: label('form', 'Formularz'),
      type: 'relationship',
      relationTo: 'forms',
      required: true,
    },
  ],
}
