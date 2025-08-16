import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { authOptions } from "@/app/config/auth";

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
