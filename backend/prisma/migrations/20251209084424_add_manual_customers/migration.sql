-- CreateTable
CREATE TABLE `ManualCustomers` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `companyId` INTEGER NOT NULL,
    `manualLeadCategoryId` INTEGER NOT NULL,
    `payload` JSON NOT NULL,
    `status` ENUM('INACTIVE', 'CONVERTED') NULL,
    `requirements` JSON NULL,
    `tag` JSON NULL,
    `priority` ENUM('HIGH', 'MEDIUM', 'LOW') NULL,
    `note` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `ManualCustomers` ADD CONSTRAINT `ManualCustomers_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `UserAuth`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ManualCustomers` ADD CONSTRAINT `ManualCustomers_companyId_fkey` FOREIGN KEY (`companyId`) REFERENCES `Company`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ManualCustomers` ADD CONSTRAINT `ManualCustomers_manualLeadCategoryId_fkey` FOREIGN KEY (`manualLeadCategoryId`) REFERENCES `ManualLeadCategory`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
