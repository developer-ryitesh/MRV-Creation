"use client";
import { Middleware } from "@reduxjs/toolkit";
import { toast } from "@/libs/sonner";

export const toastMiddleware: Middleware = (_) => (next) => (action: any) => {
   if (action?.type.endsWith("/fulfilled") && !action?.type?.includes("!")) {
      toast({ title: `${action?.payload?.message || "sucessfull.."}`, type: "DONE", action: { label: "close", onClick: () => null } });
   }
   if (action?.type.endsWith("/rejected") && !action?.type?.includes("!")) {
      toast({ title: `${action?.payload?.message || "rejected.."}`, type: "ERROR", action: { label: "close", onClick: () => null } });
   }
   return next(action);
};
