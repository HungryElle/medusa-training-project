import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20260212050337 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "review" ("id" text not null, "stars" integer not null, "title" text not null, "content" text not null, "product_id" text not null, "customer_id" text not null, "order_id" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "review_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_review_deleted_at" ON "review" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`drop table if exists "reviews" cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`create table if not exists "reviews" ("id" text not null, "stars" integer not null, "title" text not null, "content" text not null, "product_id" text not null, "customer_id" text not null, "order_id" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "reviews_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_reviews_deleted_at" ON "reviews" ("deleted_at") WHERE deleted_at IS NULL;`);

    this.addSql(`drop table if exists "review" cascade;`);
  }

}
