/*
  Warnings:

  - You are about to alter the column `status` on the `QueryTicket` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(20))`.
  - Added the required column `type` to the `QueryTicket` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `QueryTicket` ADD COLUMN `type` ENUM('FEATURE', 'ISSUE', 'QUESTION') NOT NULL,
    MODIFY `status` ENUM('OPEN', 'CLOSED', 'RESOLVED', 'INPROGRESS') NOT NULL DEFAULT 'OPEN';
