"use client";
export const dynamic = "force-dynamic";
import { userAuthService } from "@/app/account/services/user-auth.service";
import ErrorMessageFormik from "@/libs/formik/components/error-message.formik";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { Card, DigitalTimer, Loading } from "@/shared/components";
import { TextField, Button2 } from "@/shared/ui";
import { IsolationTemplate } from "@/shared/utils";
import { Field, Form, Formik, FormikHelpers } from "formik";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import * as Yup from "yup";

export default function ForgotPasswordView() {
   const dispatch = useAppDispatch();
   const { forgotPassword, resetPassword } = useAppSelector((state) => state.user.auth);
   const router = useRouter();

   const [fields] = useState({
      email: "",
      otp: "",
      password: "",
   });
   const [timer, setTimer] = useState(0);
   const [step, setStep] = useState(1);

   const onSendOtp = async (email: string) => {
      try {
         const data = await dispatch(userAuthService.forgotPassword.api({ email })).unwrap();
         const expireTime = new Date(data.data.OTPexpireTime).getTime();
         const now = Date.now();
         const remainingSeconds = Math.max(0, Math.floor((expireTime - now) / 1000));
         setStep(2);
         setTimer(remainingSeconds);
      } catch (error) {
         return;
      }
   };

   const onRestPassword = async (value: any, helpers: FormikHelpers<any>) => {
      try {
         await dispatch(userAuthService.resetPassword.api(value)).unwrap();
         helpers.resetForm();
         router.replace("/auth/login");
      } catch (error) {
         return;
      }
   };

   return (
      <div className="flex min-h-[90vh] items-center justify-center">
         <Card className="w-full max-w-md p-8">
            <h2 className="mb-4 text-center text-2xl font-bold text-gray-800">Forgot Password</h2>
            <p className="mb-6 text-center text-sm text-gray-600">Enter your registered email address and we’ll send you a link to reset your password</p>
            <Formik
               enableReinitialize
               initialValues={fields}
               onSubmit={onRestPassword}
               validationSchema={Yup.object({
                  email: Yup.string().email("Enter a valid email address").required("Email is required"),
                  otp: Yup.string()
                     .length(6, "OTP must be exactly 6 digits")
                     .matches(/^[0-9]+$/, "OTP must contain only numbers")
                     .required("OTP is required"),
                  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
               })}>
               {(formik) => (
                  <Form className="space-y-3">
                     {step === 1 && (
                        <>
                           <div>
                              <TextField type="email" required label="Email" {...formik.getFieldProps("email")} />
                              <ErrorMessageFormik name="email" />
                           </div>
                           <Button2
                              type="button"
                              size="md"
                              variant="default"
                              accent="primary"
                              className="w-full"
                              disabled={!formik.values.email}
                              onClick={() => onSendOtp(formik.values.email)}
                              loading={forgotPassword.isLoading}>
                              Send Otp
                           </Button2>
                        </>
                     )}
                     {step === 2 && (
                        <>
                           <div>
                              <div className="flex items-center justify-between mb-1">
                                 <label className="text-sm">Otp</label>
                                 <DigitalTimer
                                    timer={timer}
                                    setTimer={setTimer}
                                    Label={({ time }) => <p className="text-red-400">{time}</p>}
                                    Component={() => (
                                       <Button2 //
                                          type="button"
                                          size="md"
                                          variant="link"
                                          accent="primary"
                                          onClick={() => onSendOtp?.(formik.values.email)}
                                          loading={forgotPassword.isLoading}>
                                          Resend
                                       </Button2>
                                    )}
                                 />
                              </div>
                              <TextField {...formik.getFieldProps("otp")} />
                              <ErrorMessageFormik name="otp" />
                           </div>
                           <IsolationTemplate vars={{ isShow: false }}>
                              {(vars, set) => (
                                 <div>
                                    <Field //
                                       as={TextField}
                                       type={vars.isShow ? "text" : "password"}
                                       label="New Password"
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
                           <Button2 type="submit" size="md" variant="default" accent="primary" className="w-full" loading={resetPassword.isLoading}>
                              Reset Password
                           </Button2>
                        </>
                     )}
                  </Form>
               )}
            </Formik>

            <p className="mt-6 text-center text-sm text-gray-600">
               Remembered your password?{" "}
               <Link href="login" className="text-blue-600 hover:underline">
                  Back to Login
               </Link>
            </p>
         </Card>
      </div>
   );
}
