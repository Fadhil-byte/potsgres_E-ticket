-- CreateEnum
CREATE TYPE "Role" AS ENUM ('SUPERADMIN', 'MASKAPAI');

-- CreateTable
CREATE TABLE "Pengguna" (
    "id" TEXT NOT NULL,
    "kodeMaskapai" TEXT,
    "namaMaskapai" TEXT,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "namaPesawat" TEXT,
    "role" "Role" NOT NULL DEFAULT 'MASKAPAI',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Pengguna_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Pengguna_kodeMaskapai_key" ON "Pengguna"("kodeMaskapai");

-- CreateIndex
CREATE UNIQUE INDEX "Pengguna_email_key" ON "Pengguna"("email");

-- CreateIndex
CREATE INDEX "Pengguna_email_idx" ON "Pengguna"("email");
