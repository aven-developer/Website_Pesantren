const { PrismaClient } = require("@prisma/client");
const p = new PrismaClient();

async function main() {
  const tagihan = await p.tagihan.findMany({
    include: { santri: { select: { nama: true, nis: true } } },
  });
  console.log("=== TAGIHAN ===");
  console.log("Count:", tagihan.length);
  tagihan.forEach((t) => {
    console.log(
      "- " +
        t.santri.nama +
        " | " +
        t.judul +
        " | " +
        t.jenis +
        " | " +
        t.status +
        " | Rp" +
        t.jumlah,
    );
  });

  const tabungan = await p.tabungan.findMany({
    include: { santri: { select: { nama: true, nis: true } } },
  });
  console.log("\n=== TABUNGAN ===");
  console.log("Count:", tabungan.length);
  tabungan.forEach((t) => {
    console.log("- " + t.santri.nama + " | Saldo: Rp" + t.saldo);
  });
}

main()
  .catch((e) => console.error(e))
  .finally(() => p.$disconnect());
