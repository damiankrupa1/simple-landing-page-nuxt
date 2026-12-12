/**
 * @fileoverview Media collection configuration for Payload CMS
 * @module Media
 */

import type { CollectionConfig } from 'payload'

import { atLeast, isAdmin } from '../access/roles'
import { both, label } from '../i18n/labels'

/**
 * Media collection configuration
 * Defines the structure and fields for media uploads in Payload CMS
 *
 * @type {CollectionConfig}
 * @property {string} slug - Unique identifier for the collection
 * @property {Object} access - Access control configuration
 * @property {Function} access.read - Function determining read access (public in this case)
 * @property {Array<Object>} fields - Field definitions for the collection
 * @property {Object} fields.alt - Text field for image alt text
 * @property {boolean} upload - Enables file upload functionality
 */
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: both('Media', 'Plik multimedialny'), plural: both('Media', 'Pliki multimedialne') },
  access: {
    read: () => true,
    create: atLeast('editor'),
    update: atLeast('editor'),
    delete: isAdmin,
  },
  fields: [
    {
      name: 'alt',
      label: label('alt', 'Tekst alternatywny'),
      type: 'text',
      localized: true,
      required: true,
    },
  ],
  upload: true,
}
