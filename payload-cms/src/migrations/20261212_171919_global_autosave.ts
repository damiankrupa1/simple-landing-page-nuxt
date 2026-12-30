import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "_navigation_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_footer_content_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_studio_story_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_brands_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_journal_section_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_campaign_slides_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_category_tiles_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_shop_the_look_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_size_guide_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_product_page_info_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_info_shipping_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_info_returns_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_info_size_guide_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_info_track_order_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_info_faq_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_info_about_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_info_studio_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_info_journal_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_info_materials_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_info_careers_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_info_terms_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_info_privacy_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_info_cookies_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_info_accessibility_v" ADD COLUMN "autosave" boolean;
  CREATE INDEX "_navigation_v_autosave_idx" ON "_navigation_v" USING btree ("autosave");
  CREATE INDEX "_footer_content_v_autosave_idx" ON "_footer_content_v" USING btree ("autosave");
  CREATE INDEX "_studio_story_v_autosave_idx" ON "_studio_story_v" USING btree ("autosave");
  CREATE INDEX "_brands_v_autosave_idx" ON "_brands_v" USING btree ("autosave");
  CREATE INDEX "_journal_section_v_autosave_idx" ON "_journal_section_v" USING btree ("autosave");
  CREATE INDEX "_campaign_slides_v_autosave_idx" ON "_campaign_slides_v" USING btree ("autosave");
  CREATE INDEX "_category_tiles_v_autosave_idx" ON "_category_tiles_v" USING btree ("autosave");
  CREATE INDEX "_shop_the_look_v_autosave_idx" ON "_shop_the_look_v" USING btree ("autosave");
  CREATE INDEX "_size_guide_v_autosave_idx" ON "_size_guide_v" USING btree ("autosave");
  CREATE INDEX "_product_page_info_v_autosave_idx" ON "_product_page_info_v" USING btree ("autosave");
  CREATE INDEX "_info_shipping_v_autosave_idx" ON "_info_shipping_v" USING btree ("autosave");
  CREATE INDEX "_info_returns_v_autosave_idx" ON "_info_returns_v" USING btree ("autosave");
  CREATE INDEX "_info_size_guide_v_autosave_idx" ON "_info_size_guide_v" USING btree ("autosave");
  CREATE INDEX "_info_track_order_v_autosave_idx" ON "_info_track_order_v" USING btree ("autosave");
  CREATE INDEX "_info_faq_v_autosave_idx" ON "_info_faq_v" USING btree ("autosave");
  CREATE INDEX "_info_about_v_autosave_idx" ON "_info_about_v" USING btree ("autosave");
  CREATE INDEX "_info_studio_v_autosave_idx" ON "_info_studio_v" USING btree ("autosave");
  CREATE INDEX "_info_journal_v_autosave_idx" ON "_info_journal_v" USING btree ("autosave");
  CREATE INDEX "_info_materials_v_autosave_idx" ON "_info_materials_v" USING btree ("autosave");
  CREATE INDEX "_info_careers_v_autosave_idx" ON "_info_careers_v" USING btree ("autosave");
  CREATE INDEX "_info_terms_v_autosave_idx" ON "_info_terms_v" USING btree ("autosave");
  CREATE INDEX "_info_privacy_v_autosave_idx" ON "_info_privacy_v" USING btree ("autosave");
  CREATE INDEX "_info_cookies_v_autosave_idx" ON "_info_cookies_v" USING btree ("autosave");
  CREATE INDEX "_info_accessibility_v_autosave_idx" ON "_info_accessibility_v" USING btree ("autosave");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "_navigation_v_autosave_idx";
  DROP INDEX "_footer_content_v_autosave_idx";
  DROP INDEX "_studio_story_v_autosave_idx";
  DROP INDEX "_brands_v_autosave_idx";
  DROP INDEX "_journal_section_v_autosave_idx";
  DROP INDEX "_campaign_slides_v_autosave_idx";
  DROP INDEX "_category_tiles_v_autosave_idx";
  DROP INDEX "_shop_the_look_v_autosave_idx";
  DROP INDEX "_size_guide_v_autosave_idx";
  DROP INDEX "_product_page_info_v_autosave_idx";
  DROP INDEX "_info_shipping_v_autosave_idx";
  DROP INDEX "_info_returns_v_autosave_idx";
  DROP INDEX "_info_size_guide_v_autosave_idx";
  DROP INDEX "_info_track_order_v_autosave_idx";
  DROP INDEX "_info_faq_v_autosave_idx";
  DROP INDEX "_info_about_v_autosave_idx";
  DROP INDEX "_info_studio_v_autosave_idx";
  DROP INDEX "_info_journal_v_autosave_idx";
  DROP INDEX "_info_materials_v_autosave_idx";
  DROP INDEX "_info_careers_v_autosave_idx";
  DROP INDEX "_info_terms_v_autosave_idx";
  DROP INDEX "_info_privacy_v_autosave_idx";
  DROP INDEX "_info_cookies_v_autosave_idx";
  DROP INDEX "_info_accessibility_v_autosave_idx";
  ALTER TABLE "_navigation_v" DROP COLUMN "autosave";
  ALTER TABLE "_footer_content_v" DROP COLUMN "autosave";
  ALTER TABLE "_studio_story_v" DROP COLUMN "autosave";
  ALTER TABLE "_brands_v" DROP COLUMN "autosave";
  ALTER TABLE "_journal_section_v" DROP COLUMN "autosave";
  ALTER TABLE "_campaign_slides_v" DROP COLUMN "autosave";
  ALTER TABLE "_category_tiles_v" DROP COLUMN "autosave";
  ALTER TABLE "_shop_the_look_v" DROP COLUMN "autosave";
  ALTER TABLE "_size_guide_v" DROP COLUMN "autosave";
  ALTER TABLE "_product_page_info_v" DROP COLUMN "autosave";
  ALTER TABLE "_info_shipping_v" DROP COLUMN "autosave";
  ALTER TABLE "_info_returns_v" DROP COLUMN "autosave";
  ALTER TABLE "_info_size_guide_v" DROP COLUMN "autosave";
  ALTER TABLE "_info_track_order_v" DROP COLUMN "autosave";
  ALTER TABLE "_info_faq_v" DROP COLUMN "autosave";
  ALTER TABLE "_info_about_v" DROP COLUMN "autosave";
  ALTER TABLE "_info_studio_v" DROP COLUMN "autosave";
  ALTER TABLE "_info_journal_v" DROP COLUMN "autosave";
  ALTER TABLE "_info_materials_v" DROP COLUMN "autosave";
  ALTER TABLE "_info_careers_v" DROP COLUMN "autosave";
  ALTER TABLE "_info_terms_v" DROP COLUMN "autosave";
  ALTER TABLE "_info_privacy_v" DROP COLUMN "autosave";
  ALTER TABLE "_info_cookies_v" DROP COLUMN "autosave";
  ALTER TABLE "_info_accessibility_v" DROP COLUMN "autosave";`)
}
