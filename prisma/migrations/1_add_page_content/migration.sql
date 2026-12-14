-- CreateTable
CREATE TABLE "page_content" (
    "id" SERIAL NOT NULL,
    "entity_type" TEXT NOT NULL,
    "entity_slug" TEXT NOT NULL,
    "locale" TEXT NOT NULL,
    "data" TEXT NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "page_content_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "page_content_entity_type_entity_slug_locale_key" ON "page_content"("entity_type", "entity_slug", "locale");
