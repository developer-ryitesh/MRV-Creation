"use client";
import { TextFieldFormik } from "@/libs/formik";
import { Card, PageHeader } from "@/shared/components";
import { Button2 } from "@/shared/ui";
import { Form, Formik } from "formik";
import React from "react";
import useProfileController from "./profile.controller";

export default function ProfileView() {
   const ctrl = useProfileController();
   return (
      <>
         <PageHeader heading="Profile" />
         <Card className="p-2 md:p-6 md:max-w-[70%]">
            <Formik enableReinitialize initialValues={ctrl.fileds} onSubmit={ctrl.onUpdateUserDetails}>
               <Form>
                  <div className="grid grid-cols-2 gap-3">
                     <div className="col-span-2">
                        <TextFieldFormik //
                           disabled
                           name="profile.email"
                           label="Email"
                           placeholder="Email"
                        />
                     </div>
                     <div>
                        <TextFieldFormik //
                           label="First Name"
                           placeholder="First Name"
                           name="profile.firstname"
                        />
                     </div>
                     <div>
                        <TextFieldFormik //
                           label="Lastname"
                           placeholder="Lastname"
                           name="profile.lastname"
                        />
                     </div>
                     <div className="col-span-2 text-end">
                        <Button2 type="submit" loading={ctrl.updateProfile.isLoading}>
                           Save
                        </Button2>
                     </div>
                  </div>
               </Form>
            </Formik>
         </Card>
      </>
   );
}
