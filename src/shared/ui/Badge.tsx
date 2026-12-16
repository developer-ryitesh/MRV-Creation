import React from "react";
import { cn } from "../functions";

type Props = {
   title: string;
   iconAfter?: any;
   iconBefore?: any;
   bg?: string;
   color?: string;
   className?: string;
};
export function Badge({ title, iconAfter, iconBefore, bg = "", color = "", className = "" }: Props) {
   return (
      <span //
         className={cn("rounded-[30px] inline-flex text-xs capitalize px-[8px] py-[3px] items-center gap-2 text-[13px]", className)}
         style={{ background: bg, color: color }}>
         {iconBefore && iconBefore} {title} {iconAfter && iconAfter}
      </span>
   );
}
