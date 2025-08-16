import CredentialsProvider from "next-auth/providers/credentials";
import { getServerSession } from "next-auth/next";
// import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import axios from "axios";


// const login = async (credentials) => {
//   try {
//      const res = await axios.post(
//         "http://localhost:8000/token",
//          new URLSearchParams({
//             username: credentials.username,
//             password: credentials.password,
//         }),
//             {
//                 headers: {
//                 "Content-Type": "application/x-www-form-urlencoded",
//                 },
//             }
//             );

//           const user = res.data;

//           if (user && user.access_token) {
//             console.log("token", user)
//             return user
//           }

//           return null;
//   } catch (err) {
//     console.log(err);
//     throw new Error("Failed to login!");
//   }
// };


// ...authConfig,
export const authOptions={  
   adapter: PrismaAdapter(prisma),
    session: {
      strategy: "jwt",
    },
    providers: [
      CredentialsProvider({
        name: "Credentials",
        credentials: {
          email: {},
          password: {},
        },
        async authorize(credentials) {
          const user = await prisma.user.findUnique({
            where: { email: credentials?.email, password:credentials?.password },
          });

          console.log("login user", user)
  
          if (!user || !credentials?.password) return null;
  
          const isValid = await bcrypt.compare(credentials.password, user.password);
          if (!user) return null;
  
          return user;
        },
      }),
    ],
    callbacks: {
      async jwt({ token, user }) {
        if (user) {
          token.role = user.role;
          token.id = user.id;
        }
        return token;
      },
      async session({ session, token }) {
        if (token) {
          session.user.id = token.id;
          session.user.role = token.role;
        }
        return session;
      },
    },
    pages: {
      signIn: "/login",
    },
    secret: process.env.NEXTAUTH_SECRET,
  };



const getSession = () => getServerSession(authOptions)

export { getSession }