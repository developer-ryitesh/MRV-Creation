"use client";
import { Card, PageHeader, Table } from "@/shared/components";
import useOrderController from "./order.controller";
import { Badge, Button2 } from "@/shared/ui";
import { formatNumber } from "@/shared/pipes";
import moment from "moment";
import { SwitchCase } from "@/shared/utils";
import { ORDER_STATUS } from "@/app/account/constants/order.constant";

export default function OrderListView() {
   const ctrl = useOrderController();
   return (
      <>
         {/* Header */}
         <PageHeader heading="Orders" backLink="/account/profile" />
         {/* Orders Table */}
         <Card>
            <Table
               loading={ctrl.getOrders.isLoading}
               colums={[
                  { label: "Order Id", key: "order" },
                  { label: "Customer", key: "customer" },
                  { label: "Items", key: "items" },
                  { label: "Subtotal", key: "subtotal" },
                  { label: "Status", key: "status" },
                  { label: "Date", key: "date" },
                  { label: "", key: "more" },
               ]}
               dataList={ctrl.getOrders.data.map((order) => ({
                  order: <span>#{order.orderNumber}</span>,
                  customer: <span className="text-gray-500 text-xs">{order.customerEmail}</span>,
                  items: <span className="text-gray-500 text-xs">{order.totalQty}</span>,
                  subtotal: <span className="text-gray-500 text-xs">₹{formatNumber(order.subTotalWithDiscountInclTax)}</span>,
                  status: (
                     <SwitchCase
                        value={order.status}
                        cases={{
                           new: (
                              <Badge //
                                 title={ORDER_STATUS[order.status]?.LABEL}
                                 className={ORDER_STATUS[order.status]?.CLASSNAME}
                              />
                           ),
                           pending: (
                              <Badge //
                                 title={ORDER_STATUS[order.status]?.LABEL}
                                 className={ORDER_STATUS[order.status]?.CLASSNAME}
                              />
                           ),
                           processing: (
                              <Badge //
                                 title={ORDER_STATUS[order.status]?.LABEL}
                                 className={ORDER_STATUS[order.status]?.CLASSNAME}
                              />
                           ),
                           shipped: (
                              <Badge //
                                 title={ORDER_STATUS[order.status]?.LABEL}
                                 className={ORDER_STATUS[order.status]?.CLASSNAME}
                              />
                           ),
                           delivered: (
                              <Badge //
                                 title={ORDER_STATUS[order.status]?.LABEL}
                                 className={ORDER_STATUS[order.status]?.CLASSNAME}
                              />
                           ),
                           cancelled: (
                              <Badge //
                                 title={ORDER_STATUS[order.status]?.LABEL}
                                 className={ORDER_STATUS[order.status]?.CLASSNAME}
                              />
                           ),
                           failed: (
                              <Badge //
                                 title={ORDER_STATUS[order.status]?.LABEL}
                                 className={ORDER_STATUS[order.status]?.CLASSNAME}
                              />
                           ),
                           returned: (
                              <Badge //
                                 title={ORDER_STATUS[order.status]?.LABEL}
                                 className={ORDER_STATUS[order.status]?.CLASSNAME}
                              />
                           ),
                        }}
                     />
                  ),
                  date: <span className="text-gray-500 text-xs">{moment(order.createdAt).format("DD MMM YYYY")}</span>,
                  more: (
                     <Button2 size="sm" variant="link" href={`/account/orders/${order.id}`}>
                        View Order
                     </Button2>
                  ),
               }))}
            />
         </Card>
      </>
   );
}
