import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { Card, LoadingWrapper, Modal } from "@/shared/components";
import { Badge, Button2 } from "@/shared/ui";
import React, { useEffect } from "react";
import CheckAddress from "./CheckAddress";
import { IFormikSubmit } from "@/libs/formik";
import { useCheckoutContext } from "../context";
import { userAddressService } from "@/app/account/services/user-address.service";
import { cartService } from "@/app/(store)/services/cart.service";
import { FaArrowLeft } from "react-icons/fa";
import { IoMdAdd } from "react-icons/io";

export default function ShippingAddress() {
   const { getAddress, createAddress, checkShippingAddress } = useAppSelector((state) => state.user.address);
   const ctx = useCheckoutContext();
   const dispatch = useAppDispatch();

   const onBack = () => ctx.setState((prev) => ({ ...prev, step: 1 }));

   const onCartAddress = async (addressId: string) => {
      try {
         await dispatch(
            cartService.createCartAddress.api({
               customerAddressId: addressId,
               isBillingAddress: true,
               isShippingAddress: true,
            })
         ).unwrap();
      } catch (error) {
         return;
      }
   };

   const onSubmit: IFormikSubmit = async (value, formikHelpers) => {
      try {
         const { shippingMethod, id, ...address } = value;
         if (!id) {
            const { data } = await dispatch(userAddressService.createAddress.api(address)).unwrap();
            await onCartAddress(data?.id);
            formikHelpers?.callback?.();
            ctx.setState((prev) => ({ ...prev, step: 3, addressId: data?.id }));
         } else {
            await onCartAddress(id);
            formikHelpers?.callback?.();
            ctx.setState((prev) => ({ ...prev, step: 3, addressId: id }));
         }
      } catch (error) {
         return;
      }
   };

   useEffect(() => {
      dispatch(userAddressService.getAddress.api()).unwrap();
      return () => {};
   }, []);

   return (
      <>
         <LoadingWrapper isLoading={getAddress.isLoading}>
            <Card
               heading="Shipping Address"
               className="p-2 border-0"
               more={
                  <Button2 type="button" size="sm" variant="text" accent="primary" onClick={onBack}>
                     <FaArrowLeft /> Back
                  </Button2>
               }>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {getAddress.data?.map((address) => (
                     <Card
                        heading="Address"
                        className="border border-gray-200 p-4"
                        more={
                           address?.isDefault && (
                              <Badge //
                                 title="Default"
                                 bg="#E4E5E7"
                                 color="#202223"
                              />
                           )
                        }>
                        <div className="bg-gray-50 p-3 min-h-28">
                           <span className="text-xs">{`${address.address1}, ${address.address2}, ${address.city},${address.province}, ${address.country}`}</span>
                        </div>

                        <div className="text-end mt-3">
                           <CheckAddress
                              onSubmit={onSubmit}
                              loading={createAddress.isLoading || checkShippingAddress.isLoading}
                              patchValues={address}
                              Trigger={({ onOpen }) => (
                                 <Button2 type="button" variant="outline" size="sm" onClick={onOpen}>
                                    Shipping here
                                 </Button2>
                              )}
                           />
                        </div>
                     </Card>
                  ))}
                  <CheckAddress
                     onSubmit={onSubmit}
                     loading={createAddress.isLoading || checkShippingAddress.isLoading}
                     Trigger={({ onOpen }) => (
                        <Card className="border h-full border-dashed  flex justify-center items-center py-4">
                           <button onClick={onOpen} className="cursor-pointer">
                              <IoMdAdd size={25} className="mx-auto" />
                              Add Address
                           </button>
                        </Card>
                     )}
                  />
               </div>
            </Card>
         </LoadingWrapper>
      </>
   );
}
