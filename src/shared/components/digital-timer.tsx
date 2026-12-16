"use client";
import { ComponentType, Dispatch, SetStateAction, useEffect, type JSX } from "react";

type Props = {
   timer?: number;
   setTimer?: Dispatch<SetStateAction<number>>;
   callback?: () => void;
   Component?: (reset: (val: number) => void) => JSX.Element;
   Label?: ComponentType<{ time: string }>;
};

export function DigitalTimer({ timer = 120, setTimer, callback, Component, Label }: Props) {
   const seconds = Math.floor(timer % 60);
   const minutes = Math.floor((timer / 60) % 60);
   const hours = Math.floor((timer / 3600) % 24);

   const formattedTime = [hours, minutes, seconds].map((val) => val.toString().padStart(2, "0")).join(":");

   useEffect(() => {
      if (timer === 0) {
         callback?.();
         return;
      }

      const tiktik = setTimeout(() => {
         setTimer?.((prev) => prev - 1);
      }, 1000);

      return () => clearTimeout(tiktik);
   }, [timer]);

   const resetTimer = (val: number) => setTimer?.(val);

   if (timer === 0 && Component) {
      return Component(resetTimer);
   }

   return Label ? <Label time={formattedTime} /> : formattedTime;
}
