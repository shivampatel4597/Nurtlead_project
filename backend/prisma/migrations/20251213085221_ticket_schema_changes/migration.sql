/*
  Warnings:

  - You are about to drop the column `priority` on the `QueryTicket` table. All the data in the column will be lost.
  - Added the required column `ticketNo` to the `QueryTicket` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `QueryTicket` DROP COLUMN `priority`,
    ADD COLUMN `ticketNo` VARCHAR(191) NOT NULL;
