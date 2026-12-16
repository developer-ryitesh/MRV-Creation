"use client";
import React from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { cn } from "../functions";

type FeatureProps = {
   loading?: boolean;
};
type Props = React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> & FeatureProps;

export function Button({ loading, className = "", ...props }: Props) {
   const disabled = props.disabled || loading;
   return (
      <button //
         {...props}
         className={cn("flex justify-center items-center gap-2 disabled:bg-gray-300 disabled:text-gray-200", className)}
         disabled={disabled}>
         {loading && <AiOutlineLoading3Quarters className="spin" />}
         {props.children}
      </button>
   );
}

