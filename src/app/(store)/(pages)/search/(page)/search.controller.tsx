import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { useEffect, useRef, useState } from "react";

export default function useSearchController() {
   const dispatch = useAppDispatch();
   const { getProducts } = useAppSelector((state) => state.store.product);
   const [show, setShow] = useState(true);
   const [search, setSearch] = useState("");
   const wrapperRef = useRef<any>(null);

   useEffect(() => {
      function handleClickOutside(event: MouseEvent) {
         if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
            setShow(false);
         }
      }
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
         document.removeEventListener("mousedown", handleClickOutside);
      };
   }, []);
   return { show, setShow, search, setSearch, dispatch, wrapperRef, getProducts };
}
