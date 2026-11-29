ALTER TABLE "Project"
  ADD COLUMN "architecture" TEXT,
  ADD COLUMN "problem" TEXT,
  ADD COLUMN "solution" TEXT,
  ADD COLUMN "lessonsLearned" TEXT,
  ADD COLUMN "gallery" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN "seoTitle" VARCHAR(160),
  ADD COLUMN "seoDescription" VARCHAR(320),
  ADD COLUMN "ogImage" VARCHAR(2048),
  ADD COLUMN "canonicalUrl" VARCHAR(2048);
