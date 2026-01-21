import CredentialsProvider from "next-auth/providers/credentials"
import { prisma } from './prisma'
import bcrypt from 'bcryptjs'

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email dan password diperlukan")
        }

        const user = await prisma.pengguna.findUnique({
          where: { email: credentials.email }
        })

        if (!user) {
          throw new Error("Email tidak ditemukan")
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        )

        if (!isPasswordValid) {
          throw new Error("Password salah")
        }

        return {
          id: user.id,
          email: user.email,
          name: user.namaMaskapai || user.email,
          role: user.role,
          kodeMaskapai: user.kodeMaskapai,
          namaPesawat: user.namaPesawat
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.id = user.id
        token.kodeMaskapai = user.kodeMaskapai
        token.namaPesawat = user.namaPesawat
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.role = token.role
        session.user.id = token.id
        session.user.kodeMaskapai = token.kodeMaskapai
        session.user.namaPesawat = token.namaPesawat
      }
      return session
    }
  },
  pages: {
    signIn: '/auth/login',
    signUp: '/auth/register'
  },
  secret: process.env.NEXTAUTH_SECRET
}