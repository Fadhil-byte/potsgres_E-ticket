import { prisma } from '../../../lib/prisma'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method tidak diizinkan' })
  }

  try {
    const maskapai = await prisma.pengguna.findMany({
      where: {
        role: 'MASKAPAI'
      },
      select: {
        id: true,
        kodeMaskapai: true,
        namaMaskapai: true,
        email: true,
        namaPesawat: true,
        createdAt: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    res.status(200).json(maskapai)
  } catch (error) {
    console.error('Error fetching maskapai:', error)
    res.status(500).json({ message: 'Terjadi kesalahan server' })
  }
}