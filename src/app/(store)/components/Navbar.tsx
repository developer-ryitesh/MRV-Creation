"use client";
import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { Area } from "@/libs/widgets";
import { OffCanvas, OffCanvasRef } from "@/shared/components";
import { useMediaQuery } from "@/shared/hooks";
import { Button } from "@/shared/ui";
import Link from "next/link";
import React, { useEffect, useRef } from "react";
import { HiMenuAlt1 } from "react-icons/hi";
import { FaUserCircle } from "react-icons/fa";
import { MdSearch, MdShoppingCart } from "react-icons/md";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { cartService } from "../services/cart.service";
import SearchBar from "./SearchBar";
import { Container } from "./Container";

export default function Navbar() {
   const { userSession } = useAppSelector((state) => state.user.auth);
   const { getStore } = useAppSelector((state) => state.store.info);
   const { getToCart } = useAppSelector((state) => state.store.cart);
   const offCanvasRef = useRef<OffCanvasRef>(null);
   const screen = useMediaQuery();
   const dispatch = useAppDispatch();

   useEffect(() => {
      dispatch(cartService.getToCart.api());
      return () => {};
   }, []);

   const cartCount = getToCart?.data?.items?.length || 0;
   return (
      <div className="sticky top-0 left-0 w-full shadow z-3 bg-white">
         <div className="bg-primary">
            <Container className="flex justify-end">
               <div className="flex gap-2 p-1.5 text-foreground">
                  <FaFacebook />
                  <FaInstagram />
                  <FaYoutube />
               </div>
            </Container>
         </div>
         <nav className="flex items-center justify-between px-4 md:px-[70px] py-3" data-theme-navbar>
            {/* logo & hamburger Menu */}
            <div className="flex items-center gap-3">
               {!screen.lg && (
                  <div>
                     <Button onClick={() => offCanvasRef.current?.toggle()}>
                        <HiMenuAlt1 size={30} />
                     </Button>
                  </div>
               )}
               <Link href="/">
                  <img //
                     src={getStore.data?.config?.storeLogo}
                     alt={getStore.data?.config?.storeName}
                     width={50}
                     height={50}
                  />
               </Link>
            </div>

            {/* navigation section */}
            <OffCanvas isFragment={screen.lg} ref={offCanvasRef} width="320px" direction="left" className="p-5">
               <Link href="/" className="block border border-gray-200 lg:hidden p-2 mb-3">
                  <img //
                     src={getStore.data?.config?.storeLogo}
                     alt={getStore.data?.config?.storeName}
                     width={100}
                     height={100}
                     className="mb-3 block mx-auto"
                  />
               </Link>
               <div className="flex flex-col lg:flex-row gap-2 md:gap-4">
                  <Area id="header" noOuter />
               </div>
            </OffCanvas>

            {/* action section */}
            <div className="flex items-center gap-4">
               <SearchBar
                  Trigger={({ toggle }) => (
                     <button onClick={() => toggle(true)}>
                        <MdSearch size={25} />
                     </button>
                  )}
                  asModal
               />
               <Link href="/cart" {...(cartCount !== 0 ? { "data-badge": cartCount } : {})}>
                  <MdShoppingCart size={25} />
               </Link>
               {userSession.data ? (
                  <Link href="../account">
                     <FaUserCircle size={25} />
                  </Link>
               ) : (
                  <Link href="/auth/login?redirect=/account">
                     <FaUserCircle size={25} />
                  </Link>
               )}
            </div>
         </nav>
      </div>
   );
}
