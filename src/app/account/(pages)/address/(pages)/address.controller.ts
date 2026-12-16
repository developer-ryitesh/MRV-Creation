"use client";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { IFormikSubmit } from "@/libs/formik";
import { ICustomerAddress } from "@/app/account/types/user-address.type";
import { userAddressService } from "../../../services/user-address.service";

export default function useAddressController() {
   const { getAddress, updateAddress, createAddress, deleteCustomerAddress, userAddressActionId } = useAppSelector((state) => state.user.address);
   const dispatch = useAppDispatch();
   const fields: ICustomerAddress[] = [...getAddress.data];

   const onUpdateAddress: IFormikSubmit = async (data, formikHelpers) => {
      try {
         await dispatch(userAddressService.updateAddress.api(data));
         dispatch(userAddressService.getAddress.api());
         formikHelpers?.callback?.();
      } catch (error) {
         return;
      }
   };

   const onCreateAddress: IFormikSubmit = async (data, formikHelpers) => {
      try {
         await dispatch(userAddressService.createAddress.api(data));
         dispatch(userAddressService.getAddress.api());
         formikHelpers?.callback?.();
      } catch (error) {
         return;
      }
   };

   const onSetDefaultAddress = async (id: string) => {
      try {
         await dispatch(userAddressService.setDefaultAddress.api(id)).unwrap();
         dispatch(userAddressService.getAddress.api());
      } catch (error) {
         return;
      }
   };

   const onDeleteCustomerAddress = async (id: string) => {
      try {
         await dispatch(userAddressService.deleteCustomerAddress.api(id)).unwrap();
         dispatch(userAddressService.getAddress.api());
      } catch (error) {
         return;
      }
   };

   useEffect(() => {
      dispatch(userAddressService.getAddress.api());
   }, []);

   return { fields, getAddress, updateAddress, onSetDefaultAddress, onUpdateAddress, onCreateAddress, createAddress, onDeleteCustomerAddress, deleteCustomerAddress, userAddressActionId };
}
