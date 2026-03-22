-- DropForeignKey
ALTER TABLE `CampaignEmail` DROP FOREIGN KEY `CampaignEmail_campaignId_fkey`;

-- DropForeignKey
ALTER TABLE `EmailLog` DROP FOREIGN KEY `EmailLog_campaignId_fkey`;

-- AddForeignKey
ALTER TABLE `CampaignEmail` ADD CONSTRAINT `CampaignEmail_campaignId_fkey` FOREIGN KEY (`campaignId`) REFERENCES `EmailCampaign`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EmailLog` ADD CONSTRAINT `EmailLog_campaignId_fkey` FOREIGN KEY (`campaignId`) REFERENCES `EmailCampaign`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
