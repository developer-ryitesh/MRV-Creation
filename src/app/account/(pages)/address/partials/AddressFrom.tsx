"use client";

import { ICustomerAddress } from "@/app/account/types/user-address.type";
import { IFormComponent, type IFormikSubmit, TextareaFormik, TextFieldFormik } from "@/libs/formik";
import ErrorMessageFormik from "@/libs/formik/components/error-message.formik";

import { Card, Location, Modal, ModalRef } from "@/shared/components";
import { Button2 } from "@/shared/ui";
import { Form, Formik } from "formik";
import React, { ComponentType, useRef } from "react";
import * as Yup from "yup";

// type Props = {
//   onSubmit: (value: any, formikHelper: any) => Promise<void>;
//   loading?: boolean;
//   pathcValue?: ICustomerAddress;
//   Trigger: ComponentType<{ setOpen: () => void }>;
// };

type Props = IFormComponent<ICustomerAddress> & {
   Trigger?: ComponentType<{ setOpen: () => void }>;
   isFragment?: boolean;
};

export default function AddressForm({ onSubmit, loading, patchValues, Trigger, isFragment }: Props) {
   const modalRef = useRef<ModalRef>(null);

   const initialValues: ICustomerAddress = {
      fullName: patchValues?.fullName || "",
      telephone: patchValues?.telephone || "",
      address1: patchValues?.address1 || "",
      address2: patchValues?.address2 || "",
      postcode: patchValues?.postcode || "",
      city: patchValues?.city || "",
      province: patchValues?.province || "",
      country: patchValues?.country || "",
      isDefault: patchValues?.isDefault || false,
      createdAt: patchValues?.createdAt || new Date(),
      updatedAt: patchValues?.updatedAt || new Date(),
      id: patchValues?.id || "0",
      customerId: patchValues?.customerId || "",
   };

   return (
      <>
         {Trigger && <Trigger setOpen={() => modalRef.current?.setIsOpen(true)} />}
         <Modal ref={modalRef} isFragment={isFragment} className="!p-0 rounded-2xl overflow-hidden shadow-2xl border border-gray-200  max-w-[850px] w-full" closeable={false}>
            <Card //
               heading={<h1 className="text-xl">{patchValues ? "Edit Address" : "Add New Address"}</h1>}
               className="p-4">
               <Formik
                  enableReinitialize
                  initialValues={initialValues}
                  validationSchema={Yup.object().shape({
                     fullName: Yup.string().required("Full name is required").min(3, "Full name must be at least 3 characters"),
                     telephone: Yup.string().required("Telephone is required"),
                     address1: Yup.string().required("Address Line 1 is required"),
                     address2: Yup.string().optional(),
                     postcode: Yup.string().required("Postcode is required").min(4, "Postcode must be at least 4 characters"),
                     city: Yup.string().required("City is required"),
                     province: Yup.string().required("Province is required"),
                     country: Yup.string().required("Country is required"),
                  })}
                  onSubmit={(value, formikHelper) => {
                     formikHelper.callback = () => modalRef.current?.setIsOpen(false);
                     onSubmit(value, formikHelper);
                  }}>
                  {(formik) => (
                     <Form className="grid grid-cols-12 gap-3 bg-white backdrop-blur-sm">
                        {/* Section Title */}
                        <div className="col-span-12">
                           <h3 className="text-sm font-semibold text-gray-500 uppercase">Personal Information</h3>
                        </div>

                        <div className="col-span-12 md:col-span-6">
                           <TextFieldFormik name="fullName" label="Full Name" placeholder="John Doe" />
                        </div>

                        <div className="col-span-12 md:col-span-6">
                           <TextFieldFormik name="telephone" label="Telephone" placeholder="+91 9876543210" />
                        </div>

                        {/* Address Section */}
                        <div className="col-span-12 mt-3">
                           <h3 className="text-sm font-semibold text-gray-500 uppercase">Address Details</h3>
                        </div>

                        <div className="col-span-6">
                           <TextareaFormik name="address1" label="Address Line 1" placeholder="Street, house number…" rows={4} />
                        </div>

                        <div className="col-span-6">
                           <TextareaFormik name="address2" label="Address Line 2" placeholder="Apartment, suite (optional)" rows={4} />
                        </div>

                        <div className="col-span-12 md:col-span-6">
                           <Location.Countries {...formik.getFieldProps("country")} />
                           <ErrorMessageFormik name="country" />
                        </div>

                        <div className="col-span-12 md:col-span-6">
                           <Location.States //
                              countryCode={formik.values.country}
                              {...formik.getFieldProps("province")}
                           />
                           <ErrorMessageFormik name="province" />
                        </div>

                        <div className="col-span-12 md:col-span-6">
                           <TextFieldFormik name="city" label="City" placeholder="Mumbai" />
                        </div>

                        <div className="col-span-12 md:col-span-6">
                           <TextFieldFormik name="postcode" label="Postal Code" placeholder="400001" />
                        </div>

                        {/* Default Checkbox */}

                        {/* BUTTON */}
                        <div className="col-span-12 flex justify-end mt-2 gap-2">
                           <Button2 type="button" size="sm" variant="outline" accent="secondary" onClick={() => modalRef.current?.setIsOpen(false)}>
                              Cancel
                           </Button2>
                           <Button2 type="submit" size="sm" loading={loading}>
                              {Boolean(patchValues) ? "Update Address" : "Save Address"}
                           </Button2>
                        </div>
                     </Form>
                  )}
               </Formik>
            </Card>
         </Modal>
      </>
   );
}
