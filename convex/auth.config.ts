import { defineAuth } from "@convex-dev/auth/server";
import { Password } from "@convex-dev/auth/providers";

export const { auth, signIn, signOut, store } = defineAuth({
  providers: [Password],
});
