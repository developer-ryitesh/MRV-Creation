import React, { ReactNode } from "react";
import { MdAccountCircle, MdOutlineLocalShipping } from "react-icons/md";
import { Card } from "@/shared/components";
import { Button2 } from "@/shared/ui";
import { FaLocationDot } from "react-icons/fa6";
import { Container } from "@/app/(store)/components/Container";
import Navbar from "@/app/(store)/components/Navbar";
import CustomerSession from "@/session/customer.session";
import Logout from "./components/Logout";
import { FaLock } from "react-icons/fa";

type Props = { children: ReactNode };
export default function AccountLayout({ children }: Props) {
   return (
      <CustomerSession>
         <Navbar />
         <Container className="flex flex-col lg:flex-row gap-4 mt-3">
            <aside className="w-full lg:w-[350px]">
               <Card className="border-0 lg:p-4">
                  <div className="flex flex-row justify-evenly lg:flex-col gap-2">
                     <span className="text-2xl capitalize font-semibold mb-3 hidden lg:block">My Account</span>
                     <Button2 //
                        href="/account/profile"
                        size="md"
                        variant="text"
                        className="justify-start"
                        accent="dark"
                        activeClass="bg-primary text-white hover:text-white">
                        <MdAccountCircle size={22} /> <span className="hidden lg:block">Profile</span>
                     </Button2>
                     <Button2 //
                        href="/account/orders"
                        size="md"
                        variant="text"
                        className="justify-start"
                        accent="dark"
                        activeClass="bg-primary text-white hover:text-white">
                        <MdOutlineLocalShipping size={22} /> <span className="hidden lg:block">Orders</span>
                     </Button2>
                     <Button2 //
                        href="/account/address"
                        size="md"
                        variant="text"
                        className="justify-start"
                        accent="dark"
                        activeClass="bg-primary text-white hover:text-white">
                        <FaLocationDot size={22} /> <span className="hidden lg:block">Address </span>
                     </Button2>
                     <Button2 //
                        href="/account/change-password"
                        size="md"
                        variant="text"
                        className="justify-start"
                        accent="dark"
                        activeClass="bg-primary text-white hover:text-white">
                        <FaLock size={22} /> <span className="hidden lg:block">Change Password</span>
                     </Button2>
                     <Logout />
                  </div>
               </Card>
            </aside>
            <div className="w-full h-screen">{children}</div>
         </Container>
      </CustomerSession>
   );
}
