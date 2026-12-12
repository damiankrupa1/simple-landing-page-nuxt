import type { GlobalConfig } from 'payload'

/**
 * How long the editor must stop typing before the draft is saved (ms). Payload's default is 2000.
 *
 * Autosave is what makes the storefront's Live Preview follow the form (#41). The storefront does not merge
 * Payload's unsaved form state (`payload-live-preview` messages); it refetches the saved draft when Payload
 * posts `payload-document-event`, and Payload posts that only after a save. Without autosave the preview
 * changed only on "Save draft" or publish. Each autosave updates the same autosave version (it does not add
 * one per keystroke) and the preview URL stays the same within the hour, so the frame is not reloaded.
 */
export const GLOBAL_AUTOSAVE_INTERVAL_MS = 1000

/**
 * Drafts for the storefront Globals. Autosave saves the draft shortly after each edit, which is what the
 * Live Preview shows (see above); "Save draft" stays visible for an explicit save. Autosave never publishes:
 * it always saves with `draft=true`, which editors may do (`enforcePublishRole`). `validate: false` (default)
 * lets a draft miss required fields; publishing still validates. `max` keeps the history short (globals use
 * `max`, not `maxPerDoc`).
 */
export const globalVersions = {
  drafts: { autosave: { interval: GLOBAL_AUTOSAVE_INTERVAL_MS, showSaveDraftButton: true } },
  max: 30,
} satisfies NonNullable<GlobalConfig['versions']>
