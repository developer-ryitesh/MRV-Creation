import { FaCcStripe, FaPaypal } from "react-icons/fa";
import { SiPhonepe, SiRazorpay } from "react-icons/si";
import { BsCash } from "react-icons/bs";

export const PAYMENT_METHODS = {
   STRIPE: {
      value: "stripe",
      label: "stripe",
      icon: <FaCcStripe size={25} />,
   },
   COD: {
      value: "cod",
      label: "cash on delivery",
      icon: <BsCash size={25} />,
   },
   PAYPAL: {
      value: "paypal",
      label: "paypal",
      icon: <FaPaypal size={25} />,
   },
   PHONEPE: {
      value: "phonepe",
      label: "phonepe",
      icon: <SiPhonepe size={25} />,
   },
   RAZORPAY: {
      value: "razorpay",
      label: "Razorpay",
      icon: <SiRazorpay size={25} />,
   },
} as const;
