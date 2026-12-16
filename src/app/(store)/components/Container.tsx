import { cn } from "@/shared/functions";
import React, { ReactNode } from "react";

type Props = React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>;
export function Container({ className, ...props }: Props) {
   return <div className={cn("w-[90%] mx-auto", className)} {...props} />;
}
