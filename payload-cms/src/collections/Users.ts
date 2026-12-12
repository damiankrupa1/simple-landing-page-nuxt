/**
 * @fileoverview Users collection configuration for Payload CMS
 * @module Users
 */

import { APIError, type Access, type CollectionConfig, type FieldAccess } from 'payload'
import { medusaRevoke } from '../endpoints/medusaRevoke'
import { medusaSso } from '../endpoints/medusaSso'
import { withErrorCapture } from '../endpoints/withErrorCapture'
import { ROLES, isAdmin, isSuperAdmin, normalizeRole, roleOf, userAtLeast } from '../access/roles'
import { userUpdateAccess } from '../access/userUpdateAccess'
import { both, inPanelLanguage, label } from '../i18n/labels'

/**
 * Users collection configuration
 * Defines the structure and fields for user accounts in Payload CMS
 *
 * @type {CollectionConfig}
 * @property {string} slug - Unique identifier for the collection
 * @property {Object} admin - Admin panel configuration
 * @property {string} admin.useAsTitle - Field to use as title in admin UI
 * @property {boolean} auth - Enables authentication functionality
 * @property {Array<Object>} fields - Additional field definitions for the collection
 */
// Medusa admin embeds /admin in an iframe. On sibling subdomains of one domain that is same-site and
// 'Lax' works. When the two apps are on unrelated sites (for example two *.up.railway.app domains)
// the browser drops a 'Lax' cookie set inside the iframe, so set PAYLOAD_COOKIE_SAMESITE=None.
const cookieSameSite = process.env.PAYLOAD_COOKIE_SAMESITE === 'None' ? 'None' : 'Lax'

/** Polish names of the roles in the account's role select (English keeps the role value, as before). */
const ROLE_LABELS_PL: Record<(typeof ROLES)[number], string> = {
  none: 'Brak dostępu',
  viewer: 'Podgląd',
  editor: 'Redaktor',
  publisher: 'Publikujący',
  admin: 'Administrator',
}

/** Identity fields are owned by Medusa once the account is linked, so the account view shows them read-only. */
const notLinkedToMedusa: FieldAccess = ({ doc }) => !doc?.medusaUserId

/** Admins see and change every account; everybody else only their own. */
const adminOrSelf: Access = ({ req: { user } }) => {
  // Ids are per collection: an API key account (`service-users`) with id 1 must not match the user with id 1.
  if (!user || user.collection !== 'users') return false
  return roleOf(user) === 'admin' ? true : { id: { equals: user.id } }
}

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: both('User', 'Użytkownik'), plural: both('Users', 'Użytkownicy') },
  admin: {
    useAsTitle: 'email',
    // Only super admins (PAYLOAD_SUPER_ADMIN_EMAILS) see the Users tab; it also closes its admin routes. Access
    // rules below are unchanged: this only hides the screens.
    hidden: ({ user }) => !isSuperAdmin(user),
  },
  access: {
    // Default deny: only a user with a role from Medusa gets into the admin panel (`none` sees /admin/unauthorized).
    admin: ({ req }) => userAtLeast(req.user, 'viewer'),
    create: isAdmin,
    read: adminOrSelf,
    update: ({ req }) => userUpdateAccess(req.user),
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [
      // A fresh database has no Medusa to hand out roles: the first account (create-first-user) becomes admin,
      // otherwise it would be locked out of its own panel.
      async ({ data, operation, req }) => {
        if (operation !== 'create' || normalizeRole(data.role) !== 'none') return data
        const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true, req })
        return totalDocs === 0 ? { ...data, role: 'admin' } : data
      },
    ],
    beforeLogin: [
      // The password of a linked account is meaningless (random, never shown). Letting it sign in with one would
      // create a session Medusa knows nothing about, so a Medusa logout or removal could not end it.
      ({ user, req }) => {
        if (user.medusaUserId) {
          throw new APIError(
            inPanelLanguage({ req }, {
              en: 'This account signs in through the Medusa admin.',
              pl: 'To konto loguje się przez panel Medusy.',
            }),
            403,
          )
        }
        return user
      },
    ],
  },
  auth: {
    // Same length as the Medusa admin session (its default `sessionOptions.ttl`, 10 h). Payload's own default (2 h)
    // ended the session of an idle embedded tab long before Medusa's did. The two clocks still start at different
    // moments, so only the revoke endpoint makes both end together.
    tokenExpiration: 10 * 60 * 60,
    cookies: {
      // 'None' cookies are only accepted when Secure.
      secure: process.env.NODE_ENV === 'production' || cookieSameSite === 'None',
      sameSite: cookieSameSite,
      domain: process.env.PAYLOAD_COOKIE_DOMAIN || undefined,
    },
  },
  endpoints: [withErrorCapture('sso', medusaSso), withErrorCapture('revoke', medusaRevoke)],
  fields: [
    // Email is added by auth; it is declared here only to make it read-only once linked to Medusa.
    { name: 'email', type: 'email', access: { update: notLinkedToMedusa } },
    {
      name: 'name',
      label: label('name', 'Nazwa wyświetlana'),
      type: 'text',
      admin: { description: {
          en: 'Display name. Owned by Medusa for linked accounts (read-only there).',
          pl: 'Nazwa wyświetlana. Dla kont powiązanych z Medusą ustawia ją Medusa (tylko do odczytu).',
        } },
      access: { update: notLinkedToMedusa },
    },
    {
      name: 'ssoManaged',
      label: label('ssoManaged', 'Zarządzane przez SSO'),
      type: 'checkbox',
      defaultValue: false,
      admin: {
        readOnly: true,
        description: {
          en: 'Created by Medusa admin SSO (signs in through Medusa instead of a password).',
          pl: 'Utworzone przez logowanie SSO z panelu Medusy (konto loguje się przez Medusę, nie hasłem).',
        },
      },
      access: { create: () => false, update: () => false },
    },
    {
      name: 'medusaUserId',
      label: label('medusaUserId', 'ID użytkownika Medusy'),
      type: 'text',
      unique: true,
      index: true,
      admin: {
        readOnly: true,
        position: 'sidebar',
        description: {
          en: 'Stable id of the Medusa user this account is linked to. Set by SSO, never by hand.',
          pl: 'Stały identyfikator użytkownika Medusy, z którym powiązane jest to konto. Ustawiany przez SSO, nigdy ręcznie.',
        },
      },
      access: { create: () => false, update: () => false },
    },
    {
      name: 'role',
      label: label('role', 'Rola'),
      type: 'select',
      options: ROLES.map((role) => ({ label: both(role, ROLE_LABELS_PL[role]), value: role })),
      defaultValue: 'none',
      required: true,
      admin: {
        position: 'sidebar',
        description: {
          en: 'Owned by Medusa (`payload_role`) and refreshed at every SSO sign-in. `none` means no access. Only editable on accounts that are not linked to Medusa.',
          pl: 'Ustawiana przez Medusę (`payload_role`) i odświeżana przy każdym logowaniu SSO. `none` oznacza brak dostępu. Można ją zmienić tylko na kontach niepowiązanych z Medusą.',
        },
      },
      access: {
        create: ({ req }) => userAtLeast(req.user, 'admin'),
        update: ({ req, doc }) => userAtLeast(req.user, 'admin') && !doc?.medusaUserId,
      },
    },
  ],
}
