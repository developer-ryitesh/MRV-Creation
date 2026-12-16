"use client";
import { Card, Loading, NoData, PageHeader } from "@/shared/components";
import Link from "next/link";
import React from "react";
import useSingleCustomerController from "./single-customer.controller";

export default function SingleCustomerView({ id }: { id: string }) {
   const ctrl = useSingleCustomerController({ id });

   if (ctrl.getSingleCustomer.isLoading) {
      return <Loading className="h-[70vh] text-3xl" />;
   }

   const customer = ctrl.getSingleCustomer.data;

   if (!customer) {
      return null;
   }

   return (
      <div className="p-7">
         <div className="grid grid-cols-12 gap-3">
            <div className="col-span-12">
               <PageHeader backLink="/admin/customers" heading={`Editing ${customer?.fullName}`} />
            </div>
            <div className="col-span-12 lg:col-span-8">
               <Card heading={<span className="px-3">Order History</span>} className="py-3">
                  {ctrl.getOrderByCustomerId.data?.length ? (
                     <div className="overflow-x-auto">
                        <div className="w-[600px] md:w-full bg-white">
                           {ctrl.getOrderByCustomerId.data?.map((order, idx) => (
                              <React.Fragment key={`user-order-${idx}`}>
                                 <div className="flex justify-between px-3">
                                    <div className="text-[14px]">
                                       <Link href={`/admin/orders/${order.id}`} className="text-blue-600 cursor-pointer font-semibold hover:underline">
                                          #{order.id}
                                       </Link>
                                    </div>
                                    <div className="text-[14px]">{(order.createdAt)}</div>
                                    <div className="text-[14px]">{order.paymentStatus || "COD"}</div>
                                    <div className="text-[14px]">Pending</div>
                                    <div className="text-[14px]">₹{order.subTotal}</div>
                                 </div>
                                 <hr className="border-t border-gray-300 my-4" />
                              </React.Fragment>
                           ))}
                        </div>
                     </div>
                  ) : (
                     <NoData iconHeight={200} className="h-[50vh]" iconWidth={200} description="No Orders" />
                  )}
               </Card>
            </div>
            <div className="col-span-12 lg:col-span-4">
               <Card className="py-3">
                  <div className="px-3">
                     <div className="text-[12px] uppercase font-semibold mb-1">Full Name</div>
                     <div className="text-[14px]">{customer?.fullName}</div>
                  </div>
                  <hr className="border-t border-gray-300 my-4" />
                  <div className="px-3">
                     <div className="text-[12px] uppercase font-semibold mb-1">Email</div>
                     <div className="text-[14px]">{customer?.email}</div>
                  </div>
                  <hr className="border-t border-gray-300 my-4" />
                  <div className="px-3">
                     <div className="text-[12px] uppercase font-semibold mb-1">Group</div>
                     <div className="text-[14px]">{customer?.groupId || "--"}</div>
                  </div>
                  <hr className="border-t border-gray-300 my-4" />
                  <div className="px-3">
                     <div className="text-[12px] uppercase font-semibold mb-1">Status</div>
                     <div className="text-[14px]">{customer?.status ? "Enabled" : "Disabled"}</div>
                  </div>
               </Card>
            </div>
         </div>
      </div>
   );
}
