import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import StoreProvider from "@/libs/redux/providers/redux.provider";
import { Toaster } from "sonner";
import NextTopLoader from "nextjs-toploader";
import "@/styles/index.css";
import { WithClient } from "@/shared/components";

type Props = Readonly<{ children: React.ReactNode }>;
const geistSans = Geist({
   variable: "--font-geist-sans",
   subsets: ["latin"],
});

const geistMono = Geist_Mono({
   variable: "--font-geist-mono",
   subsets: ["latin"],
});

export const metadata: Metadata = {
   title: "Dashboard",
   description: "ecommerces admin dashboard",
};

export default function RootLayout({ children }: Props) {
   return (
      <html lang="en">
         <body className={[geistSans.variable, geistMono.variable].join(" ")} suppressHydrationWarning={true}>
            <WithClient>
               <StoreProvider>
                  <Toaster position="top-center" swipeDirections={["right"]} />
                  <NextTopLoader showSpinner={false} color="#000000" />
                  {children}
               </StoreProvider>
            </WithClient>
            <div id="modal-portal" />
         </body>
      </html>
   );
}
