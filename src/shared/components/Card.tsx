import React from "react";
import { cn } from "../functions";

type FeatureProps = {
   heading?: string | JSX.Element;
   more?: any;
};

type Props = React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> & FeatureProps;

export function Card({ className, heading, more, style, ...props }: Props) {
   return (
      <div //
         {...props}
         className={cn("bg-white rounded-[6px] border border-gray-200", className)}
         style={{ ...style }}>
         {heading && (
            <div className="flex justify-between mb-4">
               <h3 className="text-[16px] font-semibold">{heading}</h3>
               {more}
            </div>
         )}
         {props.children}
      </div>
   );
}
