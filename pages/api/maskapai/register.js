import { prisma } from '../../../lib/prisma'
import bcrypt from 'bcryptjs'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method tidak diizinkan' })
  }

  try {
    const { kodeMaskapai, namaMaskapai, email, password, namaPesawat } = req.body

    // Validasi input
    if (!kodeMaskapai || !namaMaskapai || !email || !password || !namaPesawat) {
      return res.status(400).json({ message: 'Semua field harus diisi' })
    }

    // Cek apakah email sudah terdaftar
    const existingUser = await prisma.pengguna.findUnique({
      where: { email }
    })

    if (existingUser) {
      return res.status(400).json({ message: 'Email sudah terdaftar' })
    }

    // Cek apakah kode maskapai sudah digunakan
    const existingKode = await prisma.pengguna.findUnique({
      where: { kodeMaskapai }
    })

    if (existingKode) {
      return res.status(400).json({ message: 'Kode maskapai sudah digunakan' })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Buat user baru
    const user = await prisma.pengguna.create({
      data: {
        kodeMaskapai,
        namaMaskapai,
        email,
        password: hashedPassword,
        namaPesawat,
        role: 'MASKAPAI'
      }
    })

    // Hapus password dari response
    const { password: _, ...userWithoutPassword } = user

    res.status(201).json({
      message: 'Registrasi berhasil',
      user: userWithoutPassword
    })

  } catch (error) {
    console.error('Registration error:', error)
    res.status(500).json({ message: 'Terjadi kesalahan server' })
  }
}