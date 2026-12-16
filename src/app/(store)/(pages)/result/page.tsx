import React from "react";
import ResultView from "./(page)/result.view";
import { PageProps } from "@/types";
import { redirect } from "next/navigation";

export type ResultParamType = {
   type: "payment" | "order";
   status: "success" | "failed" | "error";
   redirect?: string;
};
export type ResultType = Omit<ResultParamType, "type" | "redirect"> & { onRedirect: () => void };

export default async function ResultPage({ searchParams }: PageProps<any, ResultParamType>) {
   const params = await searchParams;
   if (!params?.status || !params?.type) redirect("/");

   return <ResultView {...params} />;
}

/*
  1. Order success :   http://localhost:4200/result?type=order&status=success&redirect=/account/orders
  2. Payment success : http://localhost:4200/result?type=payment&status=success&redirect=/account/orders
  3. Payment error :   http://localhost:4200/result?type=payment&status=error&redirect=/checkout
*/
