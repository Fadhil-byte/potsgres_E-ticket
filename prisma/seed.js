import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  const hashedPassword = await bcrypt.hash("12345678", 10)

  const existingSuperadmin = await prisma.pengguna.findUnique({
    where: { email: "superadmin@penerbangan.com" },
  })

  if (existingSuperadmin) {
    console.log("⚠️ Superadmin sudah ada")
    return
  }

  await prisma.pengguna.create({
    data: {
      email: "superadmin@penerbangan.com",
      password: hashedPassword,
      role: "SUPERADMIN",
      namaMaskapai: "Super Admin",
      kodeMaskapai: "SUP001",
      namaPesawat: "Admin Plane",
    },
  })

  console.log("✅ Superadmin berhasil dibuat")
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect()
  })
