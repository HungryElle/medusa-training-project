import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20260217065601 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "custom_product" ("id" text not null, "name" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "custom_product_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_custom_product_deleted_at" ON "custom_product" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "custom_product_media" ("id" text not null, "type" text check ("type" in ('main', 'preview')) not null, "fileId" text not null, "mimeType" text not null, "custom_product_id" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "custom_product_media_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_custom_product_media_custom_product_id" ON "custom_product_media" ("custom_product_id") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_custom_product_media_deleted_at" ON "custom_product_media" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "custom_product_order" ("id" text not null, "status" text check ("status" in ('pending', 'sent')) not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "custom_product_order_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_custom_product_order_deleted_at" ON "custom_product_order" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "customproduct_customproductorders" ("custom_product_order_id" text not null, "custom_product_id" text not null, constraint "customproduct_customproductorders_pkey" primary key ("custom_product_order_id", "custom_product_id"));`);

    this.addSql(`alter table if exists "custom_product_media" add constraint "custom_product_media_custom_product_id_foreign" foreign key ("custom_product_id") references "custom_product" ("id") on update cascade on delete cascade;`);

    this.addSql(`alter table if exists "customproduct_customproductorders" add constraint "customproduct_customproductorders_custom_product_120fd_foreign" foreign key ("custom_product_order_id") references "custom_product_order" ("id") on update cascade on delete cascade;`);
    this.addSql(`alter table if exists "customproduct_customproductorders" add constraint "customproduct_customproductorders_custom_product_id_foreign" foreign key ("custom_product_id") references "custom_product" ("id") on update cascade on delete cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "custom_product_media" drop constraint if exists "custom_product_media_custom_product_id_foreign";`);

    this.addSql(`alter table if exists "customproduct_customproductorders" drop constraint if exists "customproduct_customproductorders_custom_product_id_foreign";`);

    this.addSql(`alter table if exists "customproduct_customproductorders" drop constraint if exists "customproduct_customproductorders_custom_product_120fd_foreign";`);

    this.addSql(`drop table if exists "custom_product" cascade;`);

    this.addSql(`drop table if exists "custom_product_media" cascade;`);

    this.addSql(`drop table if exists "custom_product_order" cascade;`);

    this.addSql(`drop table if exists "customproduct_customproductorders" cascade;`);
  }

}
