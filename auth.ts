import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { LoginSchema } from "@/lib/validations/auth";

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),

  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {
  // Validate submitted credentials
  const validatedFields = LoginSchema.safeParse(credentials);

  if (!validatedFields.success) {
    return null;
  }

  const { email, password } = validatedFields.data;

  // Find user
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!user || !user.passwordHash) {
    return null;
  }

  // Verify password
  const passwordsMatch = await bcrypt.compare(
    password,
    user.passwordHash
  );

  if (!passwordsMatch) {
    return null;
  }

  // Authentication successful
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
  async jwt({ token, user }) {
    if (user) {
      token.id = user.id;
      token.role = user.role;
    }

    return token;
  },

  async session({ session, token }) {
    if (session.user) {
      session.user.id = token.id;
      session.user.role = token.role;
    }

    return session;
  },
},
});