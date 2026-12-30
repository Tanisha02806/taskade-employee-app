/*
  Warnings:

  - You are about to drop the column `instruction` on the `Task` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Task" DROP COLUMN "instruction",
ADD COLUMN     "instructions" TEXT;
