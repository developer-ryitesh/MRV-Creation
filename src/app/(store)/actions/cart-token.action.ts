"use server";
import { cookies } from "next/headers";

export async function addCartTokenAction(token: string) {
   const cookieStore = await cookies();
   const hasToken = cookieStore.get("cart_token")?.value;
   if (!hasToken) cookieStore.set("cart_token", token);
}
export async function deleteCartTokenAction() {
   const cookieStore = await cookies();
   cookieStore.delete("cart_token");
}

export async function getCartTokenAction() {
   const cookieStore = await cookies();
   return cookieStore.get("cart_token")?.value;
}
