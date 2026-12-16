"use client";
import React from "react";
import useCouponsController from "./coupons.controller"
import Link from "next/link";
import { Card, Loading, PageHeader, Table } from "@/shared/components";
import { Dropdown } from "@/shared/ui";
import { FaCaretUp } from "react-icons/fa";
import { GoDotFill } from "react-icons/go";
import { formatDateTime } from "@/shared/functions/format-date-time";

export default function CouponsView() {
   const ctrl = useCouponsController();

   if (ctrl.isFetching) {
      return (
         <div className="p-7">
            <PageHeader heading="Coupons" />
            <Loading />
         </div>
      );
   }
   return (
      <div className="p-7">
         <PageHeader
            heading="Coupons"
            action={{
               link: "/admin/coupons/create-coupon",
               title: "New Coupons",
            }}
         />
         <div>
            <Card className="bg-white">
               {/*--------------filter--------------------*/}
               <div className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-4">
                     <input
                        type="text"
                        className="border border-gray-300 rounded-sm text-[12px] px-3 py-1 placeholder:text-[12px] placeholder:font-semibold"
                        placeholder="Search"
                        value={ctrl.debounce?.searchKey}
                        onChange={ctrl.debounce?.onSearchChange}
                     />
                     <div>
                        <Dropdown
                           options={[
                              { value: "1", label: "Free shipping" },
                              { value: "0", label: "No free shipping" },
                           ]}
                           Component={(props) => (
                              <span className="flex items-center gap-2 border-b px-2 border-gray-300 w-[150px] justify-between">
                                 <span className="text-xs font-semibold capitalize">{props.value ? props.value : "Free shipping?"}</span>
                                 <FaCaretUp size={10} style={{ rotate: props.isShow ? "180deg" : "0deg" }} />
                              </span>
                           )}
                           OptionComponent={(props) => (
                              <span className="text-xs font-semibold capitalize">
                                 {props.label}
                              </span>
                           )}
                           onChange={(value) => {
                              const filterArr = [{ freeShipping: value === "1" }];
                              ctrl.setParam({ filter: JSON.stringify(filterArr) });
                           }}
                        />
                     </div>
                  </div>
                  <div>
                     <button
                        type="button"
                        className="text-[14px] text-blue-500 hover:underline"
                        onClick={ctrl.clearAll}
                     >
                        Clear Filter
                     </button>
                  </div>
               </div>

               {/*--------------table--------------------*/}
               <Table
                  loading={ctrl.isFetching}
                  checkable
                  checkEventList={[
                     {
                        loading: ctrl?.updateStatusCoupan.isLoading,
                        label: "Disable",
                        event: (params) => ctrl.onUpdateStatusCoupan(params, false),
                     },
                     {
                        loading: ctrl?.updateStatusCoupan.isLoading,
                        label: "Enable",
                        event: (params) => ctrl.onUpdateStatusCoupan(params, true),
                     },
                     {
                        loading: ctrl?.deleteCoupan.isLoading,
                        label: "Delete",
                        event: (params) => ctrl.onDeleteCoupan(params),
                     },
                  ]}
                  colums={[
                     { key: "coupon", label: "Coupon", sort: true },
                     { key: "start_date", label: "Start Date" },
                     { key: "end_date", label: "End Date" },
                     { key: "status", label: "Status", sort: true },
                     { key: "used_times", label: "Used Times", sort: true },
                  ]}
                  dataList={ctrl.coupons?.map((data) => {
                     const start = formatDateTime(data?.startDate);
                     const end = formatDateTime(data?.endDate);
                     return {
                        id: data.id,
                        coupon: (
                           <Link href={`/admin/coupons/${data?.id}`} className="text-[14px] font-semibold hover:underline">
                              {data?.coupon}
                           </Link>
                        ),
                        start_date: (
                           <>
                              <span className="text-[14px] block text-[#8c9196] mb-1">{start.date}</span>
                              <span className="text-[14px] block text-[#8c9196] mb-3">{start.time}</span>
                           </>
                        ),
                        end_date: (
                           <>
                              <span className="text-[14px] block text-[#8c9196] mb-1">{end.date}</span>
                              <span className="text-[14px] block text-[#8c9196] mb-3">{end.time}</span>
                           </>
                        ),
                        status: (
                           <span className="text-[14px]">
                              {data?.status ? (
                                 <GoDotFill size={20} color="#aee9d1" />
                              ) : (
                                 <GoDotFill size={20} color="#cecece" />
                              )}
                           </span>
                        ),
                        used_times: <span className="text-[14px]">{data?.usedTime}</span>,
                     };
                  })}
                  onSort={(param) => ctrl?.setParam(param)}
                  pagination={{
                     page: 1,
                     totalPages: 3,
                     total: 112,
                     limit: 12,
                     onPagination(param) {
                        ctrl.setParam(param);
                     },
                  }}
               />
            </Card>
         </div>
      </div >
   );
}
