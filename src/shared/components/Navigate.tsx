"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

type Props = {
   to: string;
   replace?: boolean;
};
export function Navigate({ to, replace }: Props) {
   const router = useRouter();

   useEffect(() => {
      if (to) {
         replace ? router.push(to) : router.replace(to);
      }
      return () => {};
   }, [to, replace]);

   return "";
}
