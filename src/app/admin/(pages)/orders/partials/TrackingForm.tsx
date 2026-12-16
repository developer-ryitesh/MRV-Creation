"use client";
import { IFormComponent, TextFieldFormik } from "@/libs/formik";
import { Card, Modal, ModalRef } from "@/shared/components";
import { Button2, Select } from "@/shared/ui";
import { Field, Form, Formik } from "formik";
import React, { ComponentType, useRef } from "react";
import * as Yup from "yup";

type Props = IFormComponent<any> & {
   Trigger: ComponentType<{ onOpen: () => void }>;
};

export default function TrackingForm({ Trigger, loading, onSubmit, patchValues }: Props) {
   const modalRef = useRef<ModalRef>(null);

   const isEdit = Boolean(patchValues);

   const initialValues = {
      carrier: "",
      trackingNumber: "",
   };

   return (
      <>
         {Trigger && <Trigger onOpen={() => modalRef.current?.setIsOpen(true)} />}

         <Modal ref={modalRef}>
            <Card heading={isEdit ? "Edit Tracking Form" : "Create Tracking Form"} className="p-3">
               <Formik
                  initialValues={patchValues ?? initialValues}
                  validationSchema={Yup.object({
                     trackingNumber: Yup.string().required("Shipping ID is required").min(5, "Shipping ID must be at least 5 characters"),
                     carrier: Yup.string().required("Shipping partner is required"),
                  })}
                  onSubmit={(value, formHelper) => {
                     
                     formHelper.callback = () => modalRef.current?.setIsOpen(false);
                     onSubmit(value, formHelper);
                  }}>
                  <Form className="w-full max-w-md mx-auto space-y-5 p-6">
                     {/* Shipping ID */}
                     <TextFieldFormik name="trackingNumber" label="Shipping ID" placeholder="Enter tracking ID" />

                     {/* Shipping Partner */}
                     <Field
                        as={Select}
                        name="carrier"
                        label="Carrier"
                        options={[
                           { label: "FedEx", value: "fedex" },
                           { label: "UDP", value: "udp" },
                           { label: "TCP", value: "tcp" },
                        ]}
                     />

                     {/* Actions */}
                     <div className="flex justify-end gap-3 pt-4 border-t">
                        <Button2 type="button" variant="outline" accent="done" onClick={() => modalRef.current?.setIsOpen(false)}>
                           Cancel
                        </Button2>

                        <Button2 type="submit" loading={loading} variant="default" accent="done">
                           Save
                        </Button2>
                     </div>
                  </Form>
               </Formik>
            </Card>
         </Modal>
      </>
   );
}
