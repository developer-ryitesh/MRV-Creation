import { useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { Pagination } from "@/shared/components";
import React from "react";
import { useFilterProduct } from "../context";

export default function ProductPagination() {
   const { getProducts } = useAppSelector((state) => state.store.product);
   const { onChangeReplace } = useFilterProduct();
   return (
      <div className="my-3">
         {getProducts?.pagination && (
            <React.Fragment>
               {getProducts?.pagination?.totalPages !== 0 && (
                  <Pagination //
                     onPageChange={(obj) => onChangeReplace(obj)}
                     currentPage={getProducts?.pagination?.currentPage}
                     limit={getProducts?.pagination?.limit}
                     totalPages={getProducts?.pagination?.totalPages}
                  />
               )}
            </React.Fragment>
         )}
      </div>
   );
}
