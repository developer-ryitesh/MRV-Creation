"use client";
import { Middleware } from "@reduxjs/toolkit";

export const loggerMiddleware: Middleware = (_) => (next) => (action: any) => {
   if (action?.type?.endsWith("/fulfilled")) {
      console.log(`[Redux] ✅ ${action.type}`);
   }
   if (action?.type?.endsWith("/rejected")) {
      console.error(`[Redux] ❌ ${action.type}`);
   }
   return next(action);
};
