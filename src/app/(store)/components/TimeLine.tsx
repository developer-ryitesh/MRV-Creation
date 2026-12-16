import React from "react";

type TimelineItem = {
   label: React.ReactNode;
   active?: boolean;
   render?: React.ReactNode; // string | JSX
};

type Props = {
   items: TimelineItem[];
   placement?: "horizontal" | "vertical";
};

export default function TimeLine({ items, placement = "horizontal" }: Props) {
   const isHorizontal = placement === "horizontal";

   const activeContent = [...items].reverse().find((x) => x.active)?.render;

   return (
      <>
         <div
            className={[
               "relative flex", //
               isHorizontal ? "flex-row items-center justify-center gap-2" : "flex-col items-start gap-2",
            ].join(" ")}>
            {items.map((item, idx) => (
               <React.Fragment key={idx}>
                  {idx !== 0 && <hr className={["border", isHorizontal ? "w-[5%]" : "h-6", item.active ? "border-green-500" : "border-gray-300"].join(" ")} />}

                  <div className={["flex gap-1", isHorizontal ? "flex-col items-center text-center" : "flex-col", item.active ? "text-green-600" : "text-gray-400"].join(" ")}>
                     <div className="flex items-center gap-1">{item.label}</div>
                  </div>
               </React.Fragment>
            ))}
         </div>

         {activeContent && <div className="mt-4">{activeContent}</div>}
      </>
   );
}
