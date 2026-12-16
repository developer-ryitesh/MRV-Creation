"use client";
export const dynamic = "force-dynamic";
import { userAuthService } from "@/app/account/services/user-auth.service";
import ErrorMessageFormik from "@/libs/formik/components/error-message.formik";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { Card } from "@/shared/components";
import { Button2, TextField } from "@/shared/ui";
import { IsolationTemplate } from "@/shared/utils";
import { Field, Form, Formik } from "formik";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiEye, FiEyeOff } from "react-icons/fi";
import * as Yup from "yup";

export default function RegisterView() {
   const dispatch = useAppDispatch();
   const router = useRouter();
   const { register } = useAppSelector((state) => state.user.auth);
   const fields = {
      name: "",
      lastname: "",
      email: "",
      password: "",
   };

   const onRegister = async (value: typeof fields) => {
      try {
         const { name, lastname, ...rest } = value;
         await dispatch(
            userAuthService.register.api({
               fullName: `${name} ${lastname}`,
               ...rest,
            })
         ).unwrap();
         router.replace("/auth");
      } catch (error) {
         return;
      }
   };
   return (
      <div className="flex min-h-[90vh] items-center justify-center">
         <Card className="w-full max-w-md p-8">
            <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">Create an Account</h2>
            <Formik
               initialValues={fields}
               onSubmit={onRegister}
               validationSchema={Yup.object({
                  name: Yup.string().min(2, "Name must be at least 2 characters").required("First name is required"),

                  lastname: Yup.string().min(2, "Last name must be at least 2 characters").required("Last name is required"),

                  email: Yup.string().email("Enter a valid email address").required("Email is required"),

                  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
               })}>
               <Form className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                     <div>
                        <Field as={TextField} label="Name" name="name" />
                        <ErrorMessageFormik name="name" />
                     </div>
                     <div>
                        <Field as={TextField} label="Last Name" name="lastname" />
                        <ErrorMessageFormik name="lastname" />
                     </div>
                  </div>
                  <div>
                     <Field as={TextField} label="Email" name="email" />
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

                  <Button2
                     type="submit"
                     size="md"
                     variant="default"
                     accent="primary"
                     className="w-full"
                     // className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white font-medium cursor-pointer"
                     loading={register.isLoading}>
                     Sign Up
                  </Button2>
               </Form>
            </Formik>

            <p className="mt-6 text-center text-sm text-gray-600">
               Already have an account?{" "}
               <Link href="login" className="text-blue-600 hover:underline">
                  Login
               </Link>
            </p>
         </Card>
      </div>
   );
}
