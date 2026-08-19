-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Project" (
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
    "wlReminderH1Sent" BOOLEAN NOT NULL DEFAULT false,
    "wlReminderLiveSent" BOOLEAN NOT NULL DEFAULT false,
    "publicReminderH1Sent" BOOLEAN NOT NULL DEFAULT false,
    "publicReminderLiveSent" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Project" ("chain", "createdAt", "discordUrl", "id", "mintPrice", "mintType", "name", "notes", "publicMintDate", "status", "updatedAt", "websiteUrl", "wlDate", "xUrl") SELECT "chain", "createdAt", "discordUrl", "id", "mintPrice", "mintType", "name", "notes", "publicMintDate", "status", "updatedAt", "websiteUrl", "wlDate", "xUrl" FROM "Project";
DROP TABLE "Project";
ALTER TABLE "new_Project" RENAME TO "Project";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
