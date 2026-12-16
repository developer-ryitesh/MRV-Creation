import React from "react";
import { cn } from "../functions";
import Link from "next/link";

type Props = React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> & {
   pathList: { label: string; link?: string }[];
};

export function Breadcrum({ pathList, ...props }: Props) {
   props.className = cn("bg-gray-100 p-2", props.className);

   return (
      <div {...props}>
         <div className="flex items-center gap-2">
            {pathList.map((elem, index) => (
               <React.Fragment key={index}>
                  {elem.link ? (
                     <Link className={index === 0 ? "text-md text-blue-800" : "text-md text-gray-800"} href={elem.link}>
                        {elem.label}
                     </Link>
                  ) : (
                     <span className={index === 0 ? "text-md text-blue-800" : "text-md text-gray-800"}>{elem.label}</span>
                  )}

                  {index !== pathList.length - 1 && <span className="text-gray-500">/</span>}
               </React.Fragment>
            ))}
         </div>
      </div>
   );
}
