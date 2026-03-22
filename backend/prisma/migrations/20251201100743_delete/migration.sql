/*
  Warnings:

  - You are about to drop the column `hobby` on the `UserDetails` table. All the data in the column will be lost.
  - You are about to drop the column `interest` on the `UserDetails` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `UserDetails` DROP COLUMN `hobby`,
    DROP COLUMN `interest`;
