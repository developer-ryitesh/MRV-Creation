"use client";
import { cartService } from "@/app/(store)/services/cart.service";
import { userAuthService } from "@/app/account/services/user-auth.service";
import ErrorMessageFormik from "@/libs/formik/components/error-message.formik";
import { useAppDispatch } from "@/libs/redux/hooks/hooks.redux";
import { Card } from "@/shared/components";
import { IsolationTemplate } from "@/shared/utils";
import { Button2, TextField } from "@/shared/ui";
import { Field, Form, Formik } from "formik";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import * as Yup from "yup";

export default function LoginView() {
   const dispatch = useAppDispatch();
   const searchParams = useSearchParams();
   const redirect = searchParams.get("redirect") || "/";
   const router = useRouter();
   const [loading, setLoading] = useState(false);
   const fields = {
      email: "",
      password: "",
   };

   const onLogin = async (value: any) => {
      try {
         setLoading(true);
         await dispatch(userAuthService.login.api(value)).unwrap();
         await dispatch(userAuthService.userSession.api()).unwrap();
         await dispatch(cartService.getToCart.api()).unwrap();
         setLoading(false);
         router.replace(redirect);
         router.refresh();
      } catch (error) {
         setLoading(false);
         return;
      }
   };

   return (
      <div className="flex min-h-[90vh] items-center justify-center">
         <Card className="w-full max-w-md p-8">
            <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">Login to Your Account</h2>
            <Formik
               initialValues={fields}
               onSubmit={onLogin}
               validationSchema={Yup.object({
                  email: Yup.string().email("Enter a valid email address").required("Email is required"),
                  password: Yup.string().min(6, "Password must be at least 6 characters long").required("Password is required"),
               })}>
               <Form className="space-y-3">
                  <div>
                     <Field as={TextField} type="email" name="email" label="Email" />
                     <ErrorMessageFormik name="email" />
                  </div>
                  <IsolationTemplate vars={{ isShow: false }}>
                     {(vars, set) => (
                        <div>
                           <Field //
                              as={TextField}
                              type={vars.isShow ? "text" : "password"}
                              label="Password"
                              name="password"
                              suffixIcon={
                                 <button type="button" onClick={() => set({ isShow: !vars.isShow })}>
                                    {vars.isShow ? <FiEyeOff /> : <FiEye />}
                                 </button>
                              }
                           />
                           <ErrorMessageFormik name="password" />
                        </div>
                     )}
                  </IsolationTemplate>
                  <div className="flex items-center justify-between">
                     <label className="flex items-center text-sm text-gray-600">
                        <input type="checkbox" className="mr-2 accent-blue-600" />
                        Remember me
                     </label>
                     <Link href="forgot-password" className="text-sm text-blue-600 hover:underline">
                        Forgot password?
                     </Link>
                  </div>

                  <Button2
                     type="submit"
                     size="md"
                     variant="default"
                     className="w-full"
                     accent="primary"
                     // className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white font-medium cursor-pointer"
                     loading={loading}>
                     Login
                  </Button2>
               </Form>
            </Formik>

            <p className="mt-6 text-center text-sm text-gray-600">
               Don’t have an account?{" "}
               <Link href="register" className="text-blue-600 hover:underline">
                  Sign up
               </Link>
            </p>
         </Card>
      </div>
   );
}
