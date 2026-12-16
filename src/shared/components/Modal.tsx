"use client";
import React, { CSSProperties, forwardRef, useImperativeHandle, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { IoClose } from "react-icons/io5";
import { cn } from "../functions";

type ModalSize = "sm" | "md" | "lg" | "xl" | "full";

type Props = {
   title?: string;
   size?: ModalSize;
   children: React.ReactNode;
   closeable?: boolean;
   className?: string;
   isFragment?: boolean;
   placement?: "top" | "center" | "bottom";
   background?: string;
};

export type ModalRef = {
   setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export const Modal = forwardRef<ModalRef, Props>(({ title, size = "md", closeable = true, className, children, isFragment, placement = "center" }, ref) => {
   const [isOpen, setIsOpen] = useState(false);
   const [mounted, setMounted] = useState(false);
   const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);

   useImperativeHandle(ref, () => ({ setIsOpen }), []);

   // ⚠️ Prevent SSR hydration crash
   useEffect(() => {
      setMounted(true);
      const el = document.getElementById("modal-portal");
      setPortalRoot(el);
   }, []);

   // Placement classes
   const placementClass = {
      top: "items-start",
      center: "items-center",
      bottom: "items-end",
   }[placement];

   // Size classes
   const sizeClass = {
      sm: "w-64",
      md: "w-96",
      lg: "w-[32rem]",
      xl: "w-[40rem]",
      full: "w-full max-w-screen-lg",
   }[size];

   if (isFragment) return <>{children}</>;

   // ❌ No DOM → No portal
   if (!mounted || !portalRoot || !isOpen) return null;

   return createPortal(
      <div className={`fixed inset-0 z-50 flex ${placementClass} justify-center bg-opacity-50 overflow-y-auto modal-fade-in`} style={styles.overlay} onClick={() => closeable && setIsOpen(false)}>
         <div className={cn(`bg-white rounded shadow`, [sizeClass, className].join(" "))} onClick={(e) => e.stopPropagation()}>
            {title && (
               <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold text-[16px]">{title}</h2>
                  {closeable && (
                     <button onClick={() => setIsOpen(false)} className="text-xl">
                        <IoClose className="text-red-500" />
                     </button>
                  )}
               </div>
            )}

            {children}
         </div>
      </div>,
      portalRoot
   );
});

Modal.displayName = "Modal";

const styles: Record<string, CSSProperties> = {
   overlay: {
      backgroundColor: "#000000a3",
   },
};
