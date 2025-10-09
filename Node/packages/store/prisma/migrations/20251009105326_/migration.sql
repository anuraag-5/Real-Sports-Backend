/*
  Warnings:

  - You are about to drop the `users` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "public"."users";

-- CreateTable
CREATE TABLE "public"."players" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "age" TEXT NOT NULL,

    CONSTRAINT "players_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."owners" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "owners_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."turfs" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "pincode" INTEGER NOT NULL,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "bookable" BOOLEAN NOT NULL DEFAULT false,
    "images" TEXT[],

    CONSTRAINT "turfs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."sports_turfs" (
    "id" TEXT NOT NULL,
    "sportId" TEXT NOT NULL,
    "turfId" TEXT NOT NULL,

    CONSTRAINT "sports_turfs_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."turfs" ADD CONSTRAINT "turfs_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "public"."owners"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."sports_turfs" ADD CONSTRAINT "sports_turfs_sportId_fkey" FOREIGN KEY ("sportId") REFERENCES "public"."sports"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."sports_turfs" ADD CONSTRAINT "sports_turfs_turfId_fkey" FOREIGN KEY ("turfId") REFERENCES "public"."turfs"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
