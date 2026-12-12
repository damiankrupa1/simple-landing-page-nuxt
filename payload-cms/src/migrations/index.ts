import * as migration_20261026_204415_initial from './20261026_204415_initial';
import * as migration_20261026_210816_users_sso from './20261026_210816_users_sso';
import * as migration_20261027_195756_s3_storage from './20261027_195756_s3_storage';
import * as migration_20261028_105229_globals from './20261028_105229_globals';
import * as migration_20261029_203821_users_roles_identity from './20261029_203821_users_roles_identity';
import * as migration_20261029_204137_sso_token_uses from './20261029_204137_sso_token_uses';
import * as migration_20261029_211004_globals_drafts from './20261029_211004_globals_drafts';
import * as migration_20261029_211311_service_users from './20261029_211311_service_users';
import * as migration_20261029_212934_newsletter_signups from './20261029_212934_newsletter_signups';
import * as migration_20261114_170046_size_guide_product_info from './20261114_170046_size_guide_product_info';
import * as migration_20261128_094146_info_pages from './20261128_094146_info_pages';
import * as migration_20261128_095011_legal_pages from './20261128_095011_legal_pages';
import * as migration_20261212_171919_global_autosave from './20261212_171919_global_autosave';

export const migrations = [
  {
    up: migration_20261026_204415_initial.up,
    down: migration_20261026_204415_initial.down,
    name: '20261026_204415_initial',
  },
  {
    up: migration_20261026_210816_users_sso.up,
    down: migration_20261026_210816_users_sso.down,
    name: '20261026_210816_users_sso',
  },
  {
    up: migration_20261027_195756_s3_storage.up,
    down: migration_20261027_195756_s3_storage.down,
    name: '20261027_195756_s3_storage',
  },
  {
    up: migration_20261028_105229_globals.up,
    down: migration_20261028_105229_globals.down,
    name: '20261028_105229_globals',
  },
  {
    up: migration_20261029_203821_users_roles_identity.up,
    down: migration_20261029_203821_users_roles_identity.down,
    name: '20261029_203821_users_roles_identity',
  },
  {
    up: migration_20261029_204137_sso_token_uses.up,
    down: migration_20261029_204137_sso_token_uses.down,
    name: '20261029_204137_sso_token_uses',
  },
  {
    up: migration_20261029_211004_globals_drafts.up,
    down: migration_20261029_211004_globals_drafts.down,
    name: '20261029_211004_globals_drafts',
  },
  {
    up: migration_20261029_211311_service_users.up,
    down: migration_20261029_211311_service_users.down,
    name: '20261029_211311_service_users',
  },
  {
    up: migration_20261029_212934_newsletter_signups.up,
    down: migration_20261029_212934_newsletter_signups.down,
    name: '20261029_212934_newsletter_signups',
  },
  {
    up: migration_20261114_170046_size_guide_product_info.up,
    down: migration_20261114_170046_size_guide_product_info.down,
    name: '20261114_170046_size_guide_product_info',
  },
  {
    up: migration_20261128_094146_info_pages.up,
    down: migration_20261128_094146_info_pages.down,
    name: '20261128_094146_info_pages',
  },
  {
    up: migration_20261128_095011_legal_pages.up,
    down: migration_20261128_095011_legal_pages.down,
    name: '20261128_095011_legal_pages',
  },
  {
    up: migration_20261212_171919_global_autosave.up,
    down: migration_20261212_171919_global_autosave.down,
    name: '20261212_171919_global_autosave'
  },
];
