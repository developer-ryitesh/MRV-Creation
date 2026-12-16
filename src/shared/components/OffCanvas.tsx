"use client";
import React, { forwardRef, useEffect, useImperativeHandle, useState, type ComponentType, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "../functions";

type Props = {
   isOpen?: boolean;
   isFragment?: boolean;
   width?: string;
   height?: string;
   direction?: "left" | "right" | "top" | "bottom";
   children: ReactNode;
   className?: string;
   Trigger?: ComponentType<{
      setOpen: React.Dispatch<React.SetStateAction<boolean>>;
   }>;
};

export type OffCanvasRef = {
   toggle: () => void;
};

export const OffCanvas = forwardRef<OffCanvasRef, Props>(({ isFragment, width = "370px", height = "300px", direction = "right", children, Trigger, className }, ref) => {
   const [open, setOpen] = useState(false);
   const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);

   useImperativeHandle(ref, () => ({
      toggle: () => setOpen((prev) => !prev),
   }));

   // ❗ Make sure portal element exists and only run on client
   useEffect(() => {
      const el = document.getElementById("modal-portal");
      setPortalRoot(el);
   }, []);

   if (isFragment) return children;

   // Direction-based classes
   const positionClass = {
      right: "top-0 right-0 h-full",
      left: "top-0 left-0 h-full",
      top: "top-0 left-0 w-full",
      bottom: "bottom-0 left-0 w-full",
   }[direction];

   const translateClass = {
      right: open ? "translate-x-0" : "translate-x-full",
      left: open ? "translate-x-0" : "-translate-x-full",
      top: open ? "translate-y-0" : "-translate-y-full",
      bottom: open ? "translate-y-0" : "translate-y-full",
   }[direction];

   // ❗ Portal not ready yet → don't render
   if (!portalRoot) return Trigger ? <Trigger setOpen={setOpen} /> : null;

   return (
      <>
         {Trigger && <Trigger setOpen={setOpen} />}

         {createPortal(
            <>
               {/* Overlay */}
               {open && (
                  <div //
                     className="fixed inset-0 bg-black/20 z-50"
                     onClick={() => setOpen(false)}
                  />
               )}

               {/* OffCanvas */}
               <div
                  className={cn(
                     [
                        "fixed bg-white shadow-lg z-50 transform", //
                        "transition-transform duration-300 ease-in-out",
                        positionClass,
                        translateClass,
                     ].join(" "),
                     className
                  )}
                  style={{
                     width: direction === "left" || direction === "right" ? width : "100%",
                     height: direction === "top" || direction === "bottom" ? height : "100%",
                  }}>
                  {children}
               </div>
            </>,
            portalRoot
         )}
      </>
   );
});
