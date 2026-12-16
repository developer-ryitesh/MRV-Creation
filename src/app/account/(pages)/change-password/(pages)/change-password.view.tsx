"use client";
import { Card, PageHeader } from "@/shared/components";
import { Button2 } from "@/shared/ui";
import { Form, Formik } from "formik";
import React from "react";
import * as Yup from "yup";
import { TextFieldFormik } from "@/libs/formik";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
import useChangePasswordController from "./change-password.controller";
import { IsolationTemplate } from "@/shared/utils";

export default function ChangePasswordView() {
   const ctrl = useChangePasswordController();
   return (
      <>
         <PageHeader heading="Change Password" backLink="/account/profile" />
         <Card className="p-2 md:p-6  md:max-w-[70%]">
            <Formik
               initialValues={ctrl.initialValues}
               validationSchema={Yup.object().shape({
                  oldPassword: Yup.string() //
                     .required("Old password is required"),
                  newPassword: Yup.string() //
                     .required("New password is required")
                     .min(6, "Password must be at least 6 characters"),
                  confirmPassword: Yup.string() //
                     .required("Confirm password is required")
                     .oneOf([Yup.ref("newPassword")], "Passwords must match"),
               })}
               onSubmit={ctrl.resetPassword}>
               {() => (
                  <Form className="flex flex-col gap-3">
                     <IsolationTemplate vars={{ oldPassword: false, newPassword: false, confirmPassword: false }}>
                        {(vars, set) => (
                           <div className="grid grid-cols-12 gap-3">
                              {/* Old Password */}
                              <div className="col-span-12">
                                 <TextFieldFormik
                                    type={vars.oldPassword ? "text" : "password"}
                                    label="Old Password"
                                    name="oldPassword"
                                    suffixIcon={<Component isShow={vars.oldPassword} set={() => set({ oldPassword: !vars.oldPassword })} />}
                                 />
                              </div>

                              {/* New Password */}
                              <div className="col-span-6">
                                 <TextFieldFormik
                                    type={vars.newPassword ? "text" : "password"}
                                    label="New Password"
                                    name="newPassword"
                                    suffixIcon={<Component isShow={vars.newPassword} set={() => set({ newPassword: !vars.newPassword })} />}
                                 />
                              </div>

                              {/* Confirm Password */}
                              <div className="col-span-6">
                                 <TextFieldFormik
                                    type={vars.confirmPassword ? "text" : "password"}
                                    label="Confirm Password"
                                    name="confirmPassword"
                                    suffixIcon={<Component isShow={vars.confirmPassword} set={() => set({ confirmPassword: !vars.confirmPassword })} />}
                                 />
                              </div>

                              <div className="col-span-12 text-end">
                                 <Button2 type="submit" loading={ctrl.updatePassword.isLoading}>
                                    Update Password
                                 </Button2>
                              </div>
                           </div>
                        )}
                     </IsolationTemplate>
                  </Form>
               )}
            </Formik>
         </Card>
      </>
   );
}

const Component = ({ isShow, set }: any) => {
   return (
      <button type="button" onClick={set}>
         {!isShow ? <IoEyeOffOutline /> : <IoEyeOutline />}
      </button>
   );
};
