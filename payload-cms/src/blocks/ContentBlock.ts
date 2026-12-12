/**
 * @fileoverview Content block configuration for Payload CMS
 * @module ContentBlock
 */

import type { Block } from 'payload'

import { both, label } from '../i18n/labels'

/**
 * Content block configuration
 * Defines the structure and fields for the content block in Payload CMS
 *
 * @type {Block}
 * @property {string} slug - Unique identifier for the block type
 * @property {Array<Object>} fields - Field definitions for the block
 * @property {Object} fields.heading - Text field for the block heading
 * @property {Object} fields.content - Rich text field for the main content
 */
export const ContentBlock: Block = {
  slug: 'content',
  labels: { singular: both('Content', 'Blok treści'), plural: both('Contents', 'Bloki treści') },
  fields: [
    {
      name: 'heading',
      label: label('heading', 'Nagłówek'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'content',
      label: label('content', 'Treść'),
      type: 'richText',
      localized: true,
      required: true,
    },
  ],
}
