import { userAddressService } from "@/app/account/services/user-address.service";
import { ICheckShipping, ICustomerAddress } from "@/app/account/types/user-address.type";
import { IFormComponent } from "@/libs/formik";
import ErrorMessageFormik from "@/libs/formik/components/error-message.formik";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { Card, LoadingWrapper, Location, Modal, ModalRef } from "@/shared/components";
import { Button2, Checkbox, Radio, Textarea, TextField } from "@/shared/ui";
import { Form, Formik, useFormikContext } from "formik";
import React, { ComponentType, useEffect, useRef, useState } from "react";
import * as Yup from "yup";

type Props = IFormComponent<ICustomerAddress> & {
   Trigger?: ComponentType<{ onOpen: () => void }>;
   isFragment?: boolean;
};

export default function CheckAddress({ Trigger, loading, patchValues, onSubmit, isFragment }: Props) {
   const modalRef = useRef<ModalRef>(null);

   const initialValues = {
      id: patchValues?.id,
      fullName: patchValues?.fullName || "",
      telephone: patchValues?.telephone || "",
      address1: patchValues?.address1 || "",
      country: patchValues?.country || "",
      province: patchValues?.province || "",
      city: patchValues?.city || "",
      postcode: patchValues?.postcode || "",
      shippingMethod: "",
   };

   return (
      <div>
         {Trigger && <Trigger onOpen={() => modalRef.current?.setIsOpen(true)} />}
         <Modal isFragment={isFragment} title="Shipping Address" size="xl" ref={modalRef} className="p-4" closeable={false}>
            <Formik
               initialValues={initialValues}
               onSubmit={(values, formikHelpers) => {
                  formikHelpers.callback = () => modalRef.current?.setIsOpen(false);
                  onSubmit(values, formikHelpers);
               }}
               validationSchema={Yup.object().shape({
                  fullName: Yup.string().required("Full name is required").min(3, "Full name must be at least 3 characters"),
                  telephone: Yup.string().required("Telephone is required"),
                  address1: Yup.string().required("Address Line 1 is required"),
                  postcode: Yup.string().required("Postcode is required").min(4, "Postcode must be at least 4 characters"),
                  city: Yup.string().required("City is required"),
                  province: Yup.string().required("Province is required"),
                  country: Yup.string().required("Country is required"),
                  shippingMethod: Yup.string().required("Shipping method is required"),
               })}>
               {(formik) => (
                  <Form className="grid grid-cols-12 gap-3">
                     <div className="col-span-6">
                        <TextField label="Full name" {...formik.getFieldProps("fullName")} />
                        <ErrorMessageFormik name="fullName" />
                     </div>
                     <div className="col-span-6">
                        <TextField label="Telephone" {...formik.getFieldProps("telephone")} />
                        <ErrorMessageFormik name="telephone" />
                     </div>
                     <div className="col-span-12">
                        <Textarea label="address" {...formik.getFieldProps("address1")} />
                        <ErrorMessageFormik name="address1" />
                     </div>
                     <div className="col-span-6">
                        <Location.Countries label="country" {...formik.getFieldProps("country")} />
                        <ErrorMessageFormik name="country" />
                     </div>
                     <div className="col-span-6">
                        <Location.States label="province" countryCode={formik.values.country} {...formik.getFieldProps("province")} />
                        <ErrorMessageFormik name="province" />
                     </div>
                     <div className="col-span-6">
                        <TextField label="City" {...formik.getFieldProps("city")} />
                        <ErrorMessageFormik name="city" />
                     </div>
                     <div className="col-span-6">
                        <TextField //
                           label="Postcode"
                           {...formik.getFieldProps("postcode")}
                        />
                        <ErrorMessageFormik name="postcode" />
                     </div>
                     <div className="col-span-12">
                        <ShippingAvailability //
                           country={formik.values.country}
                           province={formik.values.province}
                        />
                     </div>
                     <div className="col-span-12">
                        <div className="flex justify-end gap-3 mt-2">
                           <Button2 variant="outline" type="button" onClick={() => modalRef.current?.setIsOpen(false)}>
                              Cancel
                           </Button2>
                           <Button2 type="submit" loading={loading} disabled={!formik.values.shippingMethod}>
                              Continue to payment
                           </Button2>
                        </div>
                     </div>
                  </Form>
               )}
            </Formik>
         </Modal>
      </div>
   );
}

type ShippingAvailabilityProps = {
   country: string;
   province: string;
};

const ShippingAvailability = ({ country, province }: ShippingAvailabilityProps) => {
   const formk = useFormikContext();
   const { checkShippingAddress } = useAppSelector((state) => state.user.address);
   const [check, setCheck] = useState<ICheckShipping | null>(null);

   const dispatch = useAppDispatch();

   const onCheckShippingAddress = async (param: ShippingAvailabilityProps) => {
      try {
         const { data } = await dispatch(userAddressService.checkShippingAddress.api(param)) //
            .unwrap();
         setCheck(data);
      } catch (error) {
         return;
      }
   };

   useEffect(() => {
      if (country || province) {
         onCheckShippingAddress({
            country: country,
            province: country + "-" + province,
         });
      }
      return () => {};
   }, [country, province]);
   if (!check) return "";
   return (
      <LoadingWrapper isLoading={checkShippingAddress?.isLoading}>
         {check?.deliverable ? (
            <Card className="border-0">
               <span className="block text-sm mb-1">Select Method</span>
               {check?.shippingMethods?.map((method) => (
                  <React.Fragment key={method.shippingMethodId}>
                     <div className="p-2 border border-gray-200 mb-2">
                        <Radio // "Free shipping above 1000 - ₹0.00"
                           {...formk.getFieldProps("shippingMethod")}
                           id={method.shippingMethodId}
                           label={`${method.shippingMethodName} - ₹${method.shippingCost}`}
                           value={method.shippingMethodId}
                        />
                     </div>
                  </React.Fragment>
               ))}
               <ErrorMessageFormik name="shippingMethod" />
            </Card>
         ) : (
            <Card className="p-3">
               <p className="text-xs text-center text-gray-500">Sorry, there is no available method for your address</p>
            </Card>
         )}
      </LoadingWrapper>
   );
};
