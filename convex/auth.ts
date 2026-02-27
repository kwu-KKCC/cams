import { Password } from "@convex-dev/auth/providers";
import { defineAuth } from "@convex-dev/auth/server";

export const { auth, signIn, signOut, store } = defineAuth({
  providers: [Password],
});
