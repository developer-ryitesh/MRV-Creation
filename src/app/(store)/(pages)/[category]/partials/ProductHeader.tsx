import { Button2, Select } from "@/shared/ui";
import React from "react";
import { FaSortAmountDownAlt } from "react-icons/fa";
import { useFilterProduct } from "../context";
import { MdOutlineFilterAlt } from "react-icons/md";

export default function ProductHeader() {
   const { queryString, onChangeReplace, offCanvasRef } = useFilterProduct();
   const isDescOrder = queryString.includes("ob=desc");
   const hasSb = queryString.includes("sb=");
   return (
      <div className="col-span-12 flex items-center justify-between border-b border-gray-200 py-3">
         <div className="flex items-center gap-3">
            <Button2 //
               size="xs"
               variant="outline"
               accent="secondary"
               className="flex md:hidden"
               onClick={() => offCanvasRef.current?.toggle()}>
               <MdOutlineFilterAlt size={17} />
            </Button2>
            <span className="font-semibold uppercase">Products</span>
         </div>
         <div className="flex items-center gap-3">
            <span className="text-sm ">Sort By:</span>
            <Select
               eleSize="sm"
               className="w-[80px]"
               name="sb"
               onChange={(e) => {
                  const { value } = e.target;
                  onChangeReplace({ sb: value, ob: value ? "desc" : "" });
               }}
               placeholder="Select"
               options={[
                  { label: "none", value: "" }, //
                  { label: "Price", value: "price" }, //
                  { label: "Name", value: "name" }, //
               ]}
            />

            {hasSb && (
               <button onClick={() => onChangeReplace({ ob: isDescOrder ? "asc" : "desc" })}>
                  <FaSortAmountDownAlt //
                     style={{ rotate: isDescOrder ? "180deg" : "0deg" }}
                  />
               </button>
            )}
         </div>
      </div>
   );
}
