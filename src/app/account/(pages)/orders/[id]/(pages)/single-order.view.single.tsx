"use client";
import { Card, LoadingWrapper, NoData, PageHeader, Table } from "@/shared/components";
import useSingleOrderController from "./single-order.controller";
import { IAddress } from "@/app/admin/types/admin-order.type";
import { formatNumber } from "@/shared/pipes";
import TimeLine from "@/app/(store)/components/TimeLine";
import { cn } from "@/shared/functions";
import moment from "moment";
import { FaCircle } from "react-icons/fa6";
import Link from "next/link";

//₹
export default function OrderDetailsSingle({ id }: { id: string }) {
   const ctrl = useSingleOrderController({ id });

   const order = ctrl.getSingleOrder.data;
   return (
      <>
         {/* HEADER */}
         <PageHeader heading="Orders" backLink="/account/orders" />
         <LoadingWrapper isLoading={ctrl.getSingleOrder.isLoading}>
            {order ? (
               <div className="grid grid-cols-12 gap-3">
                  <div className="col-span-12 md:col-span-8 lg:col-span-9 flex flex-col gap-3">
                     {/* ORDER INFO */}
                     <Card className="p-4" heading="ORDER INFORMATION">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-sm">
                           <DisplayRow //
                              label="Customer"
                              value={order.customerFullName}
                              bold
                           />
                           <DisplayRow //
                              label="Email"
                              value={order.customerEmail}
                           />
                           <DisplayRow //
                              label="Currency"
                              value={order.currency}
                           />
                           <DisplayRow //
                              label="Created"
                              value={moment(order.createdAt).format("DD MMM YYYY, hh:mm A")}
                           />
                        </div>
                     </Card>

                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                        <Card className="p-4" heading="SHIPPING ADDRESS">
                           <AddressBlock data={order.shippingAddress} />
                        </Card>

                        <Card className="p-4">
                           <h3 className="text-[14px] uppercase font-bold mb-3">Billing Address</h3>
                           <AddressBlock data={order.billingAddress} />
                        </Card>
                     </div>

                     {/* ORDER ITEMS */}
                     <Card className="p-4" heading="ORDER ITEMS">
                        <Table
                           colums={[
                              { label: "Image", key: "img" },
                              { label: "Product", key: "product" },
                              { label: "Qty", key: "qty" },
                              { label: "Price", key: "price" },
                              { label: "Line Total", key: "lineTotal" },
                           ]}
                           dataList={order.OrderItem.map((item) => ({
                              img: (
                                 <img //
                                    src={item.thumbnail}
                                    height={60}
                                    width={60}
                                    alt="listing"
                                    className="h-[60px] w-[60px] object-contain"
                                 />
                              ),
                              product: (
                                 <div className="py-3 flex items-center gap-3 min-w-[250px]">
                                    <Link href={`/products/${item.productId}`} className="text-sm text-start block font-semibold mb-1 hover:underline">
                                       {item.productName}
                                    </Link>
                                 </div>
                              ),
                              qty: <span className="text-center">{item.qty}</span>,
                              price: <span className="text-center">₹{formatNumber(item?.productPriceInclTax)}</span>,
                              lineTotal: <span className="text-center font-semibold">₹{formatNumber(item.lineTotalInclTax)}</span>,
                           }))}
                        />
                     </Card>
                     {/* STATUE TIMELINE */}

                     {/* TOTALS */}
                     <Card className="p-4" heading="ORDER TOTALS">
                        <div className="text-sm space-y-2">
                           <DisplayRow //
                              label="Subtotal"
                              prefix="₹"
                              value={formatNumber(order.subTotal)}
                              className="justify-between"
                           />
                           <DisplayRow //
                              label="Shipping"
                              prefix="₹"
                              value={formatNumber(order.shippingFeeInclTax)}
                              className="justify-between"
                           />
                           <DisplayRow //
                              label="Tax"
                              prefix="₹"
                              value={formatNumber(Number(order.taxAmount))}
                              className="justify-between"
                           />
                           <DisplayRow //
                              label="Discount"
                              prefix="₹"
                              value={formatNumber(Number(order.discountAmount))}
                              className="justify-between"
                           />
                           <hr className="my-1 border-t border-gray-300" />
                           <DisplayRow //
                              label="Grand Total"
                              prefix="₹"
                              value={formatNumber(Number(order.grandTotal))}
                              className="justify-between"
                              bold
                           />
                        </div>
                     </Card>
                  </div>
                  <div className="col-span-12 md:col-span-4 lg:col-span-3">
                     <Card className="p-4" heading="ORDER STATUS">
                        <TimeLine
                           placement="vertical"
                           items={[
                              ...(order.timeline.order.active || []), //
                              ...(order.timeline.order.next || []),
                           ].map((status) => {
                              return {
                                 label: (
                                    <div className="flex items-center gap-2 absolute -left-1">
                                       <FaCircle size={10} />
                                       <span className="font-medium text-sm capitalize">{status}</span>
                                    </div>
                                 ),
                                 active: order.timeline.order.active.includes(status),
                              };
                           })}
                        />
                     </Card>
                     <Card className="p-4 mt-2" heading="PAYMNET STATUS">
                        <TimeLine
                           placement="vertical"
                           items={[
                              ...(order.timeline.payment?.active || []), //
                              ...(order.timeline.payment?.next || []),
                           ].map((status) => {
                              return {
                                 label: (
                                    <div className="flex items-center gap-2 absolute -left-1">
                                       <FaCircle size={10} />
                                       <span className="font-medium text-sm capitalize">{status}</span>
                                    </div>
                                 ),
                                 active: order.timeline?.payment?.active?.includes(status),
                              };
                           })}
                        />
                     </Card>
                     <Card className="p-4 mt-2" heading="SHIPMENT STATUS">
                        <TimeLine
                           placement="vertical"
                           items={[
                              ...(order.timeline.shipment.active || []), //
                              ...(order.timeline.shipment.next || []),
                           ].map((status) => {
                              return {
                                 label: (
                                    <div className="flex items-center gap-2 absolute -left-1">
                                       <FaCircle size={10} />
                                       <span className="font-medium text-sm capitalize">{status}</span>
                                    </div>
                                 ),
                                 active: order.timeline.shipment.active.includes(status),
                              };
                           })}
                        />
                     </Card>
                  </div>
               </div>
            ) : (
               <NoData iconHeight={150} iconWidth={150} description="No Order Found" />
            )}
         </LoadingWrapper>
      </>
   );
}

/* ======================== SMALL COMPONENTS ======================== */

function AddressBlock({ data }: IAddress) {
   if (!data) return <p>No address</p>;
   return (
      <div className="text-sm space-y-1">
         <p className="font-medium">{data.fullname}</p>
         <p>{data.address1}</p>
         <p>{data.address2}</p>
         <p>
            {data.city}, {data.province}
         </p>
         <p>
            {data.country} - {data.postcode}
         </p>
         <p className="font-medium mt-1">{data.telephone}</p>
      </div>
   );
}

function DisplayRow({ label, value, bold, prefix, className = "" }: { label: string; value: string; bold?: boolean; className?: string; prefix?: string }) {
   return (
      <div className={cn("flex gap-2 items-center", className)}>
         <span>{label} </span>
         <span className={[bold ? "font-bold" : "font-normal"].join(" ")}>
            {value //
               ? `${prefix || ""} ${value}`
               : "-"}
         </span>
      </div>
   );
}
