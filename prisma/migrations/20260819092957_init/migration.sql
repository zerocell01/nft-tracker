-- CreateTable
CREATE TABLE "Project" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "websiteUrl" TEXT,
    "xUrl" TEXT,
    "discordUrl" TEXT,
    "notes" TEXT,
    "mintType" TEXT NOT NULL DEFAULT 'FREE',
    "status" TEXT NOT NULL DEFAULT 'WATCHING',
    "wlDate" DATETIME,
    "publicMintDate" DATETIME,
    "mintPrice" TEXT,
    "chain" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
