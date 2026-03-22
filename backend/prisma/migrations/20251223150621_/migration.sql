/*
  Warnings:

  - You are about to drop the column `scheduledAt` on the `EmailCampaign` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `EmailCampaign` DROP COLUMN `scheduledAt`,
    ADD COLUMN `isScheduled` BOOLEAN NOT NULL DEFAULT false;
