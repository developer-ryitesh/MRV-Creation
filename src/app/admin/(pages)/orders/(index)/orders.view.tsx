"use client";
import React, { useState } from "react";
import { Card, Loading, PageHeader, Table } from "@/shared/components";
import Link from "next/link";
import { Badge, Dropdown } from "@/shared/ui";
import { FaCaretUp, FaCheckCircle, FaCircle, FaExclamationCircle, FaRegCircle, FaReply, FaSpinner, FaTimesCircle, FaTruck, FaUndo } from "react-icons/fa";
import useOrdersController from "./orders.controller";
import { SwitchCase } from "@/shared/utils";

export default function OrdersView() {
   const { orders, pagination: apiPagination, isLoading, setParam, debounce, onUpdateOrderStatus, clearAll, getOrders } = useOrdersController();
   // Local pagination state
   const [pagination, setPagination] = useState({
      page: 1,
      limit: 10,
   });

   if (isLoading) {
      <PageHeader heading="Coupons" />;
      return <Loading />;
   }
   return (
      <div className="p-7">
         <PageHeader heading="Orders" />
         <Card className="bg-white">
            {/*--------------filter--------------------*/}
            <div className="flex items-center justify-between p-4">
               <div className="flex items-center gap-4">
                  <input //
                     type="text"
                     className="border border-gray-300 rounded-sm text-[12px] px-3 py-1 placeholder:text-[12px] placeholder:font-semibold"
                     placeholder="Search"
                     value={debounce?.searchKey}
                     onChange={debounce?.onSearchChange}
                  />
                  <div>
                     <Dropdown //
                        options={[
                           { value: "pending", label: "Pending" },
                           { value: "paid", label: "Paid" },
                           { value: "canceled", label: "Canceled" },
                           { value: "authorized", label: "Authorized" },
                           { value: "failed", label: "Failed" },
                           { value: "refunded", label: "Refunded" },
                           { value: "partial_refunded", label: "Partial Refunded" },
                        ]}
                        Component={(props) => (
                           <span className="flex items-center gap-2 border-b px-2 border-gray-300 w-[130px] justify-between">
                              <span className="text-xs font-semibold capitalize">{props.value ? props.value : "Payment status"}</span>
                              <FaCaretUp size={10} style={{ rotate: props.isShow ? "180deg" : "0deg" }} />
                           </span>
                        )}
                        OptionComponent={(props) => (
                           <div className="text-xs font-semibold capitalize block py-1">
                              {/*  */}
                              {props.label}
                              {/*  */}
                           </div>
                        )}
                        onChange={(value) => {
                           setParam({ payment_status: value });
                        }}
                     />
                  </div>
                  <div>
                     <Dropdown //
                        options={[
                           { value: "pending", label: "Pending" },
                           { value: "processing", label: "Processing" },
                           { value: "shipped", label: "Shipped" },
                           { value: "delivered", label: "Delivered" },
                           { value: "cancelled", label: "Cancelled" },
                           { value: "refunded", label: "Refunded" },
                        ]}
                        Component={(props) => (
                           <span className="flex items-center gap-2 border-b px-2 border-gray-300 w-[130px] justify-between">
                              <span className="text-xs font-semibold capitalize">{props.value ? props.value : "Shipment status"}</span>
                              <FaCaretUp size={10} style={{ rotate: props.isShow ? "180deg" : "0deg" }} />
                           </span>
                        )}
                        OptionComponent={(props) => (
                           <span className="text-xs font-semibold capitalize">
                              {/*  */}
                              {props.label}
                           </span>
                        )}
                        onChange={(value) => setParam({ shipmentStatus: value })}
                     />
                  </div>
               </div>
               <div>
                  <button type="button" className="text-[14px] text-blue-500 hover:underline" onClick={clearAll}>
                     Clear Filter
                  </button>
               </div>
            </div>
            <Table //
               checkable
               checkEventList={[
                  {
                     label: "Mark as shipped",
                     event: (param: any[]) => onUpdateOrderStatus(param, "shipped"), //
                  },
               ]}
               colums={[
                  { label: "Order Number", key: "order_number", sort: true }, //
                  { label: "Date", key: "date", sort: true }, //
                  { label: "Customer Email", key: "customer_email", sort: true },
                  { label: "Shipment Status", key: "shipment_status", sort: true },
                  { label: "Payment Status", key: "payment_status", sort: true },
                  { label: "Total", key: "total", sort: true },
               ]}
               dataList={(orders ?? []).map((data: any) => ({
                  id: data.id,
                  order_number: (
                     <Link href={`/admin/orders/${data?.id}`} className="text-[14px] font-semibold hover:underline">
                        #{data?.id}
                     </Link>
                  ),
                  date: (
                     <span className="text-[14px]">
                        {/* <span>{data.date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span> */}
                        {new Date(data?.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                     </span>
                  ),
                  customer_email: (
                     <span className="text-[14px]">
                        <span>{data.customerEmail}</span>
                        <span>{data.customerEmail}</span>
                     </span>
                  ),
                  shipment_status: (
                     <SwitchCase
                        value={data.shipmentStatus}
                        cases={{
                           pending: (
                              <Badge
                                 title={data?.shipmentStatus}
                                 bg="#FFF4CC" // yellow
                                 color="#8A6D00"
                                 iconBefore={<FaRegCircle size={10} />}
                              />
                           ),
                           new: (
                              <Badge
                                 title={data?.shipmentStatus}
                                 bg="#E8F1FF" // blue
                                 color="#1A5FD0"
                                 iconBefore={<FaRegCircle size={10} />}
                              />
                           ),
                           processing: (
                              <Badge
                                 title={data?.shipmentStatus}
                                 bg="#E6F7F1" // teal
                                 color="#0B6E4F"
                                 iconBefore={<FaSpinner size={10} />}
                              />
                           ),
                           shipped: (
                              <Badge
                                 title={data?.shipmentStatus}
                                 bg="#E3F2FD" // light blue
                                 color="#0D47A1"
                                 iconBefore={<FaTruck size={10} />}
                              />
                           ),
                           delivered: (
                              <Badge
                                 title={data?.shipmentStatus}
                                 bg="#E7F6EC" // green
                                 color="#1B7F3A"
                                 iconBefore={<FaCheckCircle size={10} />}
                              />
                           ),
                           cancelled: (
                              <Badge
                                 title={data?.shipmentStatus}
                                 bg="#FDECEA" // red
                                 color="#B42318"
                                 iconBefore={<FaTimesCircle size={10} />}
                              />
                           ),
                           failed: (
                              <Badge
                                 title={data?.shipmentStatus}
                                 bg="#FCE8E6" // dark red
                                 color="#B91C1C"
                                 iconBefore={<FaExclamationCircle size={10} />}
                              />
                           ),
                           refunded: (
                              <Badge
                                 title={data?.shipmentStatus}
                                 bg="#F3E8FF" // purple
                                 color="#6B21A8"
                                 iconBefore={<FaUndo size={10} />}
                              />
                           ),
                           returned: (
                              <Badge
                                 title={data?.shipmentStatus}
                                 bg="#FFF1F2" // pink
                                 color="#9F1239"
                                 iconBefore={<FaReply size={10} />}
                              />
                           ),
                        }}
                     />
                  ),
                  payment_status: (
                     <>
                        {data?.paymentStatus === "paid" ? (
                           <Badge //
                              title={data?.paymentStatus}
                              bg="#aee9d1"
                              color="#202223"
                              iconBefore={<FaCircle size={10} color="#007f5f" />}
                           />
                        ) : (
                           <Badge //
                              title={data?.paymentStatus}
                              bg="#E4E5E7"
                              color="#202223"
                              iconBefore={<FaRegCircle size={10} />}
                           />
                        )}
                     </>
                  ),
                  total: <span className="text-[14px]">₹{data?.grandTotal}</span>,
               }))}
               onSort={(param) => setParam(param)}
               pagination={{
                  page: getOrders.pagination?.page,
                  totalPages: getOrders.pagination?.totalPages,
                  total: apiPagination?.total || getOrders.pagination?.total,
                  limit: getOrders.pagination?.limit,
                  totalCount: getOrders.pagination?.totalCount,
                  onPagination(page) {
                     setParam(page);
                  },
               }}
            />
         </Card>
      </div>
   );
}
