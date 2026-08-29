"use server";

import { clearSession } from "@/lib/auth-utils";
import { revalidatePath } from "next/cache";

export async function logout() {
  await clearSession();
  revalidatePath("/");
}
