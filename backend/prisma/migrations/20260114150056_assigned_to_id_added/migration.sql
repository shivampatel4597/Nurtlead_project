-- AlterTable
ALTER TABLE `Leads` ADD COLUMN `assignedToId` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `Leads` ADD CONSTRAINT `Leads_assignedToId_fkey` FOREIGN KEY (`assignedToId`) REFERENCES `UserAuth`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
