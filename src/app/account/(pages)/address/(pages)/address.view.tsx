"use client";
import { Card, LoadingWrapper, PageHeader } from "@/shared/components";
import React from "react";
import { Badge, Button, Button2 } from "@/shared/ui";
import useAddressController from "./address.controller";
import AddressFrom from "../partials/AddressFrom";
import { FaEdit, FaTrash } from "react-icons/fa";
import { NoData } from "@/shared/components";

export default function AddressView() {
   const ctrl = useAddressController();
   return (
      <>
         <PageHeader
            heading="Address"
            backLink="/account/profle"
            extra={
               <AddressFrom //
                  Trigger={({ setOpen }) => (
                     <Button2 onClick={setOpen} type="button" size="md">
                        + New Address
                     </Button2>
                  )}
                  onSubmit={ctrl.onCreateAddress}
                  loading={ctrl.createAddress.isLoading}
               />
            }
         />
         <Card className="md:max-w-[80%] border-0">
            <LoadingWrapper className="border-0 h-64" isLoading={ctrl?.getAddress?.isLoading}>
               {ctrl.fields.length ? (
                  ctrl.fields.map((address, index) => {
                     return (
                        <Card
                           heading={`Address (Home)`}
                           className="rounded-none border-gray-200 p-3 mb-2"
                           more={
                              address.isDefault ? (
                                 <Badge //
                                    title="Default"
                                    bg="green"
                                    color="white"
                                 />
                              ) : (
                                 <Button2 //
                                    onClick={() => ctrl.onSetDefaultAddress(address.id)}
                                    size="xs"
                                    className="px-3"
                                    accent="info">
                                    Set Default
                                 </Button2>
                              )
                           }>
                           <div className="flex justify-between">
                              <div className="flex flex-col gap-1 text-sm">
                                 <p>{`Address line 1 : ${address.address1}`}</p>
                                 <p>{`Address line 2 : ${address?.address2}`}</p>
                                 <p>{`${address.city}, (${address.province}), ${address.country}`}</p>
                              </div>
                              <div className="flex items-center gap-4">
                                 <AddressFrom
                                    Trigger={({ setOpen }) => (
                                       <Button2 variant="text" accent="info" onClick={setOpen}>
                                          <FaEdit size={20} />
                                       </Button2>
                                    )}
                                    onSubmit={ctrl.onUpdateAddress}
                                    loading={ctrl.updateAddress.isLoading}
                                    patchValues={address}
                                 />
                                 <span className="text-gray-300">|</span>
                                 <Button2 //
                                    size="icon"
                                    variant="link"
                                    accent="error"
                                    loading={ctrl.deleteCustomerAddress.isLoading && ctrl.userAddressActionId === address.id}
                                    onClick={() => ctrl.onDeleteCustomerAddress(address.id)}>
                                    <FaTrash size={15} />
                                 </Button2>
                              </div>
                           </div>
                        </Card>
                     );
                  })
               ) : (
                  <NoData //
                     description="No Address found"
                     iconHeight={100}
                     iconWidth={100}
                     className="h-64"
                  />
               )}
            </LoadingWrapper>
         </Card>
      </>
   );
}
