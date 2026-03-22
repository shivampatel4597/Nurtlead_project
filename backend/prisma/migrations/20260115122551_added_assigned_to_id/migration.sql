-- AlterTable
ALTER TABLE `Customers` ADD COLUMN `assignedToId` INTEGER NULL;

-- AlterTable
ALTER TABLE `ManualCustomers` ADD COLUMN `assignedToId` INTEGER NULL;

-- AlterTable
ALTER TABLE `ManualLeads` ADD COLUMN `assignedToId` INTEGER NULL;

-- AlterTable
ALTER TABLE `Submission` ADD COLUMN `assignedToId` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `ManualLeads` ADD CONSTRAINT `ManualLeads_assignedToId_fkey` FOREIGN KEY (`assignedToId`) REFERENCES `UserAuth`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Customers` ADD CONSTRAINT `Customers_assignedToId_fkey` FOREIGN KEY (`assignedToId`) REFERENCES `UserAuth`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ManualCustomers` ADD CONSTRAINT `ManualCustomers_assignedToId_fkey` FOREIGN KEY (`assignedToId`) REFERENCES `UserAuth`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Submission` ADD CONSTRAINT `Submission_assignedToId_fkey` FOREIGN KEY (`assignedToId`) REFERENCES `UserAuth`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
