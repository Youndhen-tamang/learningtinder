import NextAuth from "next-auth";
import { authOptions } from "./options"; // or wherever you keep authOptions

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
