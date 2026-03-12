-- ════════════════════════════════════════════════════════════════
-- Migration: Add all models missing from initial SQLite migrations
-- Target: PostgreSQL (Supabase)
-- ════════════════════════════════════════════════════════════════

-- ── User: add missing columns ────────────────────────────────────
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "password" TEXT;
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "role" TEXT NOT NULL DEFAULT 'user';
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "isPremium" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "premiumGrantedAt" TIMESTAMP(3);
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "premiumSource" TEXT;
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "stripeCustomerId" TEXT;

-- Unique index on stripeCustomerId
CREATE UNIQUE INDEX IF NOT EXISTS "User_stripeCustomerId_key" ON "User"("stripeCustomerId");

-- ── BlogPost ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "BlogPost" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "excerpt" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "coverImage" TEXT,
    "category" TEXT NOT NULL,
    "tags" TEXT NOT NULL DEFAULT '[]',
    "authorId" TEXT,
    "authorName" TEXT NOT NULL DEFAULT 'HHKH Team',
    "published" BOOLEAN NOT NULL DEFAULT false,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "views" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "publishedAt" TIMESTAMP(3),
    CONSTRAINT "BlogPost_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "BlogPost_slug_key" ON "BlogPost"("slug");
CREATE INDEX IF NOT EXISTS "BlogPost_category_idx" ON "BlogPost"("category");
CREATE INDEX IF NOT EXISTS "BlogPost_published_idx" ON "BlogPost"("published");

-- ── UserAchievement ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "UserAchievement" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "achievementId" TEXT NOT NULL,
    "unlockedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "UserAchievement_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "UserAchievement_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX IF NOT EXISTS "UserAchievement_userId_achievementId_key" ON "UserAchievement"("userId", "achievementId");

-- ── PremiumAccess ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "PremiumAccess" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "stripeSessionId" TEXT,
    "stripePaymentIntentId" TEXT,
    "promoCode" TEXT,
    "source" TEXT NOT NULL,
    "grantedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PremiumAccess_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "PremiumAccess_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX IF NOT EXISTS "PremiumAccess_userId_key" ON "PremiumAccess"("userId");
CREATE UNIQUE INDEX IF NOT EXISTS "PremiumAccess_stripeSessionId_key" ON "PremiumAccess"("stripeSessionId");

-- ── PromoCode ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "PromoCode" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "batch" TEXT NOT NULL DEFAULT 'launch',
    "usedBy" TEXT,
    "usedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PromoCode_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "PromoCode_code_key" ON "PromoCode"("code");
CREATE INDEX IF NOT EXISTS "PromoCode_code_idx" ON "PromoCode"("code");
CREATE INDEX IF NOT EXISTS "PromoCode_usedBy_idx" ON "PromoCode"("usedBy");

-- ── PasswordResetToken ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "PasswordResetToken" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PasswordResetToken_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "PasswordResetToken_token_key" ON "PasswordResetToken"("token");
CREATE INDEX IF NOT EXISTS "PasswordResetToken_email_idx" ON "PasswordResetToken"("email");

-- ── GraffitiBackground ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "GraffitiBackground" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "description" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "GraffitiBackground_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "GraffitiBackground_type_idx" ON "GraffitiBackground"("type");
CREATE INDEX IF NOT EXISTS "GraffitiBackground_isActive_idx" ON "GraffitiBackground"("isActive");

-- ── Artist ───────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "Artist" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "stageName" TEXT NOT NULL,
    "bio" TEXT,
    "city" TEXT,
    "country" TEXT,
    "branches" TEXT NOT NULL DEFAULT '[]',
    "instagram" TEXT,
    "soundcloud" TEXT,
    "spotify" TEXT,
    "youtube" TEXT,
    "website" TEXT,
    "avatarUrl" TEXT,
    "coverUrl" TEXT,
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Artist_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Artist_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX IF NOT EXISTS "Artist_userId_key" ON "Artist"("userId");
CREATE INDEX IF NOT EXISTS "Artist_isActive_idx" ON "Artist"("isActive");
CREATE INDEX IF NOT EXISTS "Artist_isVerified_idx" ON "Artist"("isVerified");

-- ── ArtistTrack ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "ArtistTrack" (
    "id" TEXT NOT NULL,
    "artistId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "soundcloudUrl" TEXT,
    "spotifyUrl" TEXT,
    "youtubeUrl" TEXT,
    "coverUrl" TEXT,
    "genre" TEXT,
    "bpm" INTEGER,
    "releaseYear" INTEGER,
    "isForSale" BOOLEAN NOT NULL DEFAULT false,
    "price" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ArtistTrack_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "ArtistTrack_artistId_fkey" FOREIGN KEY ("artistId") REFERENCES "Artist"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX IF NOT EXISTS "ArtistTrack_artistId_idx" ON "ArtistTrack"("artistId");

-- ── ArtistEvent ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "ArtistEvent" (
    "id" TEXT NOT NULL,
    "artistId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "venue" TEXT,
    "city" TEXT,
    "country" TEXT,
    "eventDate" TIMESTAMP(3) NOT NULL,
    "ticketUrl" TEXT,
    "imageUrl" TEXT,
    "isOnline" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ArtistEvent_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "ArtistEvent_artistId_fkey" FOREIGN KEY ("artistId") REFERENCES "Artist"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX IF NOT EXISTS "ArtistEvent_artistId_idx" ON "ArtistEvent"("artistId");
CREATE INDEX IF NOT EXISTS "ArtistEvent_eventDate_idx" ON "ArtistEvent"("eventDate");

-- ── Producer ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "Producer" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "city" TEXT,
    "country" TEXT,
    "instagram" TEXT,
    "email" TEXT,
    "website" TEXT,
    "soundcloud" TEXT,
    "avatarUrl" TEXT,
    "bio" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Producer_pkey" PRIMARY KEY ("id")
);

-- ── Beat ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "Beat" (
    "id" TEXT NOT NULL,
    "producerId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "bpm" INTEGER NOT NULL,
    "key" TEXT,
    "style" TEXT NOT NULL,
    "duration" INTEGER NOT NULL,
    "audioUrl" TEXT NOT NULL,
    "coverUrl" TEXT,
    "price" DOUBLE PRECISION,
    "isExclusive" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Beat_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Beat_producerId_fkey" FOREIGN KEY ("producerId") REFERENCES "Producer"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX IF NOT EXISTS "Beat_style_idx" ON "Beat"("style");
CREATE INDEX IF NOT EXISTS "Beat_isActive_idx" ON "Beat"("isActive");

-- ── FreestyleSession ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "FreestyleSession" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "beatId" TEXT NOT NULL,
    "durationSec" INTEGER NOT NULL DEFAULT 0,
    "wordsUsed" TEXT NOT NULL DEFAULT '[]',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "FreestyleSession_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "FreestyleSession_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX IF NOT EXISTS "FreestyleSession_userId_idx" ON "FreestyleSession"("userId");

-- ── BarAnalysis ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "BarAnalysis" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "title" TEXT,
    "rawText" TEXT NOT NULL,
    "syllableData" TEXT NOT NULL DEFAULT '{}',
    "rhymeScheme" TEXT,
    "totalBars" INTEGER NOT NULL DEFAULT 0,
    "avgSyllables" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "BarAnalysis_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "BarAnalysis_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX IF NOT EXISTS "BarAnalysis_userId_idx" ON "BarAnalysis"("userId");

-- ── GraffitiPiece: add missing columns if table exists ──────────
ALTER TABLE "GraffitiPiece" ADD COLUMN IF NOT EXISTS "style" TEXT NOT NULL DEFAULT 'piece';
ALTER TABLE "GraffitiPiece" ADD COLUMN IF NOT EXISTS "challenge" TEXT;
ALTER TABLE "GraffitiPiece" ADD COLUMN IF NOT EXISTS "likesCount" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "GraffitiPiece" ADD COLUMN IF NOT EXISTS "commentsCount" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "GraffitiPiece" ADD COLUMN IF NOT EXISTS "isHot" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "GraffitiPiece" ADD COLUMN IF NOT EXISTS "thumbnail" TEXT;

-- ── RateLimit ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "RateLimit" (
    "id" TEXT NOT NULL,
    "tokens" INTEGER NOT NULL,
    "lastRefill" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "RateLimit_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "RateLimit_lastRefill_idx" ON "RateLimit"("lastRefill");
