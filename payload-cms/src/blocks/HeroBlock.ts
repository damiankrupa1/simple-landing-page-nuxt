/**
 * @fileoverview Hero block configuration for Payload CMS
 * @module HeroBlock
 */

import type { Block } from 'payload'

import { both, label } from '../i18n/labels'

/**
 * Hero block configuration
 * Defines the structure and fields for the hero section block in Payload CMS
 *
 * @type {Block}
 * @property {string} slug - Unique identifier for the block type
 * @property {Array<Object>} fields - Field definitions for the block
 * @property {Object} fields.heading - Main heading text field
 * @property {Object} fields.subheading - Rich text field for the subheading
 * @property {Object} fields.image - Upload field for the hero image
 * @property {Object} fields.cta_button - Group field for call-to-action button
 * @property {Object} fields.cta_button.label - Text field for button label
 * @property {Object} fields.cta_button.url - Text field for button URL
 */
export const HeroBlock: Block = {
  slug: 'hero',
  labels: { singular: both('Hero', 'Baner główny (hero)'), plural: both('Heroes', 'Banery główne (hero)') },
  fields: [
    {
      name: 'heading',
      label: label('heading', 'Nagłówek'),
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'subheading',
      label: label('subheading', 'Podtytuł'),
      type: 'richText',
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
      name: 'cta_button',
      label: { en: 'CTA Button', pl: 'Przycisk CTA' },
      type: 'group',
      fields: [
        {
          name: 'label',
          label: label('label', 'Tekst przycisku'),
          type: 'text',
          localized: true,
          required: true,
        },
        {
          name: 'url',
          label: label('url', 'Adres URL'),
          type: 'text',
          localized: true,
          required: true,
        },
      ],
    },
  ],
}
