// app/actions/setAdminTokens.ts
"use server";
import { cookies } from "next/headers";

type ISetUserTokens = { accessUserToken: string };

export async function setUserToken({ accessUserToken }: ISetUserTokens) {
   const cookieStore = await cookies();
   cookieStore.set("accessUserToken", accessUserToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
   });
}

export async function deleteUserToken() {
   const cookieStore = await cookies();
   cookieStore.delete("accessUserToken");
}

export async function getUserToken() {
   const cookieStore = await cookies();
   const accessUserToken = cookieStore.get("accessUserToken")?.value;
   const refreshUserToken = cookieStore.get("refreshUserToken")?.value;

   return { accessUserToken, refreshUserToken };
}
