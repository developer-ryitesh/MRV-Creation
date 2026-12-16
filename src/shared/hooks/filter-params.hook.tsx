"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";

export function useFilterParams() {
   const searchParams = useSearchParams();
   const router = useRouter();
   const pathname = usePathname();

   const updateFilter = (attribute: string, value: string, checked: boolean) => {
      const key = `${attribute}[]`;
      const params = new URLSearchParams(searchParams.toString());
      const existing = params.getAll(key);

      if (checked) {
         if (!existing.includes(value)) params.append(key, value);
      } else {
         const updated = existing.filter((v) => v !== value);
         params.delete(key);
         updated.forEach((v) => params.append(key, v));
      }

      router.push(decodeURIComponent(`${pathname}?${params.toString()}`));
   };

   const getSelectedValues = (attribute: string) => {
      const key = `${attribute}[]`;
      return searchParams.getAll(key);
   };
   const queryString = searchParams.toString();

   return {
      updateFilter,
      getSelectedValues,
      queryString: queryString ? decodeURIComponent(`?${queryString}`) : "",
   };
}
