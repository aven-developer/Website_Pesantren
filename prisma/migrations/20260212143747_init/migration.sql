-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'PENGURUS', 'WALI_SANTRI', 'SANTRI');

-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('LAKI_LAKI', 'PEREMPUAN');

-- CreateEnum
CREATE TYPE "StatusSantri" AS ENUM ('AKTIF', 'LULUS', 'KELUAR', 'CUTI');

-- CreateEnum
CREATE TYPE "JenisTagihan" AS ENUM ('SPP_SYAHRIAH', 'KOST_MAKAN', 'UANG_GEDUNG', 'SERAGAM', 'KITAB', 'LAINNYA');

-- CreateEnum
CREATE TYPE "StatusTagihan" AS ENUM ('BELUM_LUNAS', 'LUNAS', 'CICIL');

-- CreateEnum
CREATE TYPE "MetodePembayaran" AS ENUM ('CASH', 'TRANSFER_MANUAL', 'PAYMENT_GATEWAY', 'SALDO_TABUNGAN');

-- CreateEnum
CREATE TYPE "JenisTransaksiTabungan" AS ENUM ('DEBIT', 'KREDIT');

-- CreateEnum
CREATE TYPE "StatusIzin" AS ENUM ('PENDING', 'DISETUJUI', 'DITOLAK', 'KEMBALI');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'WALI_SANTRI',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Wali" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "noHp" TEXT NOT NULL,
    "alamat" TEXT,
    "pekerjaan" TEXT,
    "userId" TEXT,

    CONSTRAINT "Wali_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Santri" (
    "id" TEXT NOT NULL,
    "nis" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "gender" "Gender" NOT NULL,
    "tempatLahir" TEXT,
    "tanggalLahir" TIMESTAMP(3),
    "alamat" TEXT,
    "status" "StatusSantri" NOT NULL DEFAULT 'AKTIF',
    "fotoUrl" TEXT,
    "userId" TEXT,
    "kamarId" TEXT,
    "waliId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Santri_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Kamar" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "gedung" TEXT NOT NULL,
    "kapasitas" INTEGER NOT NULL,

    CONSTRAINT "Kamar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Tagihan" (
    "id" TEXT NOT NULL,
    "judul" TEXT NOT NULL,
    "jenis" "JenisTagihan" NOT NULL,
    "jumlah" DOUBLE PRECISION NOT NULL,
    "sisaTagihan" DOUBLE PRECISION NOT NULL,
    "status" "StatusTagihan" NOT NULL DEFAULT 'BELUM_LUNAS',
    "jatuhTempo" TIMESTAMP(3),
    "santriId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Tagihan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pembayaran" (
    "id" TEXT NOT NULL,
    "jumlah" DOUBLE PRECISION NOT NULL,
    "metode" "MetodePembayaran" NOT NULL,
    "buktiUrl" TEXT,
    "status" TEXT NOT NULL,
    "tanggalBayar" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tagihanId" TEXT NOT NULL,
    "catatan" TEXT,

    CONSTRAINT "Pembayaran_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Tabungan" (
    "id" TEXT NOT NULL,
    "saldo" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "santriId" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Tabungan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransaksiTabungan" (
    "id" TEXT NOT NULL,
    "jenis" "JenisTransaksiTabungan" NOT NULL,
    "jumlah" DOUBLE PRECISION NOT NULL,
    "keterangan" TEXT,
    "tanggal" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "santriId" TEXT NOT NULL,

    CONSTRAINT "TransaksiTabungan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Hafalan" (
    "id" TEXT NOT NULL,
    "jenis" TEXT NOT NULL,
    "juz" INTEGER,
    "surat" TEXT,
    "ayat" TEXT,
    "predikat" TEXT,
    "tanggal" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "santriId" TEXT NOT NULL,

    CONSTRAINT "Hafalan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Perizinan" (
    "id" TEXT NOT NULL,
    "alasan" TEXT NOT NULL,
    "tglKeluar" TIMESTAMP(3) NOT NULL,
    "tglKembali" TIMESTAMP(3) NOT NULL,
    "status" "StatusIzin" NOT NULL DEFAULT 'PENDING',
    "catatan" TEXT,
    "santriId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Perizinan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pelanggaran" (
    "id" TEXT NOT NULL,
    "judul" TEXT NOT NULL,
    "poin" INTEGER NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "hukuman" TEXT,
    "santriId" TEXT NOT NULL,

    CONSTRAINT "Pelanggaran_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "User"("username");

-- CreateIndex
CREATE UNIQUE INDEX "Wali_userId_key" ON "Wali"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Santri_nis_key" ON "Santri"("nis");

-- CreateIndex
CREATE UNIQUE INDEX "Santri_userId_key" ON "Santri"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Tabungan_santriId_key" ON "Tabungan"("santriId");

-- AddForeignKey
ALTER TABLE "Wali" ADD CONSTRAINT "Wali_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Santri" ADD CONSTRAINT "Santri_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Santri" ADD CONSTRAINT "Santri_kamarId_fkey" FOREIGN KEY ("kamarId") REFERENCES "Kamar"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Santri" ADD CONSTRAINT "Santri_waliId_fkey" FOREIGN KEY ("waliId") REFERENCES "Wali"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Tagihan" ADD CONSTRAINT "Tagihan_santriId_fkey" FOREIGN KEY ("santriId") REFERENCES "Santri"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pembayaran" ADD CONSTRAINT "Pembayaran_tagihanId_fkey" FOREIGN KEY ("tagihanId") REFERENCES "Tagihan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Tabungan" ADD CONSTRAINT "Tabungan_santriId_fkey" FOREIGN KEY ("santriId") REFERENCES "Santri"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransaksiTabungan" ADD CONSTRAINT "TransaksiTabungan_santriId_fkey" FOREIGN KEY ("santriId") REFERENCES "Santri"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Hafalan" ADD CONSTRAINT "Hafalan_santriId_fkey" FOREIGN KEY ("santriId") REFERENCES "Santri"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Perizinan" ADD CONSTRAINT "Perizinan_santriId_fkey" FOREIGN KEY ("santriId") REFERENCES "Santri"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pelanggaran" ADD CONSTRAINT "Pelanggaran_santriId_fkey" FOREIGN KEY ("santriId") REFERENCES "Santri"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
