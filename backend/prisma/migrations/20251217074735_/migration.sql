/*
  Warnings:

  - You are about to drop the column `emailForm` on the `EmailCampaign` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `EmailCampaign` DROP COLUMN `emailForm`,
    ADD COLUMN `emailFrom` VARCHAR(191) NULL;
