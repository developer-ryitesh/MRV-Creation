import { useState, useEffect } from "react";

type Props = {
   callback: (value: string) => void;
   time: number;
};

export function useDebounce({ callback, time }: Props) {
   const [searchKey, setSearchKey] = useState("");
   const [typing, setTyping] = useState(false);

   const onSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchKey(e.target.value);
      setTyping(true); // user is typing
   };

   const onSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
         callback(searchKey.trim()); // instant call
         setTyping(false); // stop debounce trigger
      }
   };

   useEffect(() => {
      if (!typing) return; // only trigger debounce after typing
      const handler = setTimeout(() => {
         callback(searchKey.trim());
         setTyping(false);
      }, time);

      return () => clearTimeout(handler);
   }, [searchKey, typing, time, callback]);

   // Expose setSearchKey for programmatic clearing
   return { searchKey, onSearchChange, onSearchKeyDown, setSearchKey };
}
