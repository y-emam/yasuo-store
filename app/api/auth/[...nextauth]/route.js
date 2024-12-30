import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import User from "@/model/user";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";

const handler = NextAuth({
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
      checks: ["none"],
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      checks: ["none"],
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        try {
          let { email, password } = credentials;
          email = email.toLowerCase();

          const prisma = new PrismaClient();

          let user = await prisma.customers.findFirst({
            where: {
              email,
            },
          });

          if (user) {
            const passwordsMatch = await bcrypt.compare(
              password,
              user.password
            );

            if (!passwordsMatch) {
              return null;
            }

            return { data: user, role: "customer" };
          } else {

            let admin = await prisma.users.findUnique({
              where: {
                email,
              },
            });

            if (admin) {
              const passwordsMatch = await bcrypt.compare(
                password,
                admin.password
              );

              if (!passwordsMatch) {
                return null;
              }

              return { data: admin, role: "admin" };
            } else {
              return null;
            }
          }
        } catch (err) {
          console.log(err);
        }
      },
    }),
  ],
  pages: {
    signIn: "/signin",
  },
  callbacks: {
    async redirect({ url, baseUrl }) {
      return "/checkRedirect";
    },
    async signIn({ user, account, profile, email, credentials }) {
      try {
        if (user) {
          if (user.role === "admin" || account.provider !== "credentials")
            return true;

          const prisma = new PrismaClient();

          let res = await prisma.customerss.findUnique({
            where: {
              email: credentials.email.toLowerCase(),
            },
          });

          if (res) {
            return true;
          } else {
            const prisma = new PrismaClient();

            let res = await prisma.customers.create({
              data: {
                email: credentials.email.toLowerCase(),
                name: credentials.name,
                role: "CUSTOMER",
              }
            });

            if (res) {
              return true;
            } else {
              return false;
            }
          }
        }
        return true;
      } catch (err) {
        console.log(`Error occured: ${err}`);
      }
    },
    async jwt({ token, user }) {
      if (user) {
        token.user = user;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token, user }) {
      session.user = token.user;
      return { data: session, role: token.role };
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt", // Use JWT strategy for session management
  },
});

export { handler as GET, handler as POST };
