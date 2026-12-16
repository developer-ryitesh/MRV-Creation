import React, { ReactNode } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { cn } from "../functions";

type Props = React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export function Loading({ className, ...rest }: Props) {
   return (
      <div {...rest} className={cn("border-1 border-gray-300 p-3 flex items-center justify-center gap-2 rounded-sm", className)}>
         <AiOutlineLoading3Quarters className="spin" />
      </div>
   );
}
type LoaderWrapperType = Props & {
   isLoading: boolean;
   template?: ReactNode;
};
export function LoadingWrapper({ children, isLoading, title, template, ...rest }: LoaderWrapperType) {
   if (template && isLoading) {
      return template;
   }
   if (isLoading) {
      return <Loading {...rest} />;
   }

   return children;
}
