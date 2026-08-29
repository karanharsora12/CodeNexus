"use server";

import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { getSession, updateSession } from "@/lib/auth-utils";
import { revalidatePath } from "next/cache";

export async function updateProfile(data: { name: string; image?: string }) {
  try {
    const session = await getSession();
    if (!session) {
      return { success: false, error: "Unauthorized" };
    }

    if (!data.name || data.name.trim() === "") {
      return { success: false, error: "Name cannot be empty" };
    }

    // Update the database
    await db
      .update(users)
      .set({
        name: data.name.trim(),
        ...(data.image && { image: data.image }),
      })
      .where(eq(users.id, session.id));

    // Also update the encrypted session cookie so navbar reflects the change
    await updateSession({
      name: data.name.trim(),
      ...(data.image && { image: data.image }),
    });

    revalidatePath("/profile");
    revalidatePath("/settings");
    revalidatePath("/");

    return { success: true };
  } catch (error) {
    console.error("Failed to update profile:", error);
    return { success: false, error: "Failed to update profile" };
  }
}
