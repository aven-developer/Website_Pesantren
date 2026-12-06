import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const allSantri = await prisma.santri.findMany({
    select: {
      id: true,
      nama: true,
      status: true,
    },
  });

  console.log("Daftar Santri & Status:");
  allSantri.forEach((s) => {
    console.log(`- ${s.nama}: ${s.status}`);
  });

  const activeCount = allSantri.filter((s) => s.status === "AKTIF").length;
  console.log(`\nTotal Santri: ${allSantri.length}`);
  console.log(`Total Santri AKTIF: ${activeCount}`);
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
