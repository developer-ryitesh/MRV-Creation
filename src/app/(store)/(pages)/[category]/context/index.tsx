"use client";
import { OffCanvasRef } from "@/shared/components";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { createContext, ReactNode, useContext, useRef, useState } from "react";

type FilterContextType = {
   onChangeArray: (params: {
      attribute: string; //
      value: string;
      checked: boolean;
      mode?: "push" | "replace";
   }) => void;
   onChangeReplace: (updates: Record<string, string>, replace?: boolean) => void;
   getSelectedAttribute: (attribute: string) => string[];
   queryString: string;
   offCanvasRef: React.RefObject<OffCanvasRef>;
   resetFilter: () => void;
   priceSliderRef: React.MutableRefObject<{
      reset: () => void;
   } | null>;
};

const FilterProductContext = createContext<FilterContextType | undefined>(undefined);
function FilterProductProvider({ children }: { children: ReactNode }) {
   const offCanvasRef = useRef<OffCanvasRef>(null);
   const searchParams = useSearchParams();
   const router = useRouter();
   const pathname = usePathname();
   const priceSliderRef = useRef<{ reset: () => void } | null>(null);

   const resetFilter = () => {
      router.replace("?");
      priceSliderRef?.current?.reset();
   };

   const onChangeArray: FilterContextType["onChangeArray"] = ({ attribute, value, checked, mode = "replace" }) => {
      const key = attribute + "[]";
      const params = new URLSearchParams(searchParams.toString());
      const existing = params.getAll(key);

      if (checked) {
         if (!existing.includes(value)) params.append(key, value);
      } else {
         const updated = existing.filter((v) => v !== value);
         params.delete(key);
         updated.forEach((v) => params.append(key, v));
      }
      if (mode === "replace") {
         router.replace(decodeURIComponent(`${pathname}?${params.toString()}`));
      } else {
         router.push(decodeURIComponent(`${pathname}?${params.toString()}`));
      }
   };

   const onChangeReplace = (updates: Record<string, string>, replace = false) => {
      const params = new URLSearchParams(searchParams.toString());

      // remove old keys and set new ones
      Object.entries(updates).forEach(([key, value]) => {
         params.delete(key);
         if (value) params.set(key, value);
      });
      if (replace) {
         router.replace(decodeURIComponent(`${pathname}?${params.toString()}`));
      } else {
         router.push(decodeURIComponent(`${pathname}?${params.toString()}`));
      }
   };

   const getSelectedAttribute = (attribute: string, isArray = true) => {
      return searchParams.getAll(isArray ? attribute + "[]" : attribute);
   };

   const queryString = searchParams.toString();

   return (
      <FilterProductContext.Provider //
         value={{
            priceSliderRef,
            onChangeArray,
            getSelectedAttribute,
            queryString,
            onChangeReplace,
            offCanvasRef,
            resetFilter,
         }}>
         {children}
      </FilterProductContext.Provider>
   );
}

const useFilterProduct = () => {
   const ctx = useContext(FilterProductContext);
   if (!ctx) {
      throw new Error("useFilterProduct must be used inside FilterProductProvider");
   }
   return ctx;
};

export { FilterProductProvider, useFilterProduct };
