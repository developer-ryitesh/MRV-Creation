import { Loading } from "@/shared/components";
import React, { ReactNode } from "react";

type Props<T = any> = {
   isLoading?: boolean;
   loader?: ReactNode;
   dataList: T[];
   render: (item: T, index: number) => ReactNode;
   noData?: ReactNode;
   limit?: number;
   keyExtractor: (item: T, index: number) => React.Key;
};

export function ForEach<T>({ isLoading, loader, dataList, render, noData, limit, keyExtractor }: Props<T>) {
   if (isLoading) {
      return <>{loader || <Loading />}</>;
   }

   if (!Array.isArray(dataList)) {
      return <>Input must be array</>;
   }

   if (!dataList.length) {
      return <>{noData || "No Data"}</>;
   }
   if (!Boolean(keyExtractor)) {
      return "keyExtractor required!";
   }
   const list = typeof limit === "number" ? dataList.slice(0, limit) : dataList;
   return (
      <>
         {list.map((item, idx) => (
            <React.Fragment key={keyExtractor?.(item, idx) ?? idx}>
               {/*  */}
               {render(item, idx)}
               {/*  */}
            </React.Fragment>
         ))}
      </>
   );
}

/*
  <ForEach
     isLoading={true}
     loader={"...."}
     limit={3}
     dataList={[1, 2, 3, 4]} //
     keyExtractor={(x) => `s-${x}`}
     render={(item) => <div>{item}</div>}
     noData={"No Data"}
  />
*/
