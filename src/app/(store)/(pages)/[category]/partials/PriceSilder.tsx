import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Range } from "react-range";
import { useFilterProduct } from "../context";

type Props = {
   minPrice: number;
   maxPrice: number;
};

function PriceSlider({ minPrice, maxPrice }: Props, ref: any) {
   const [values, setValues] = useState([minPrice, maxPrice]);
   const { onChangeReplace } = useFilterProduct();
   const getPercent = (value: number) => ((value - values?.[0]) / (values?.[1] - values?.[0])) * 100;
   const debounceRef = useRef<NodeJS.Timeout | null>(null);

   const onChange = (newValues: number[]) => {
      setValues(newValues);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
         if (newValues[0] !== newValues[1]) {
            onChangeReplace({ minPrice: String(newValues[0]), maxPrice: String(newValues[1]) }, true);
         }
      }, 500);
   };

   useImperativeHandle(ref, () => ({ reset: () => setValues([minPrice, maxPrice]) }), []);

   return (
      <div>
         <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Min : ₹{values[0]}</span>
            <span className="text-xs text-gray-500">Max : ₹{values[1]}</span>
         </div>

         <Range
            step={10}
            min={minPrice}
            max={maxPrice}
            values={values}
            onChange={onChange}
            renderTrack={({ props, children }) => (
               <div {...props} className="w-full h-1 bg-gray-200 rounded relative">
                  <div
                     className="absolute h-1 bg-blue-500 rounded"
                     style={{
                        left: `${getPercent(values[0])}%`,
                        width: `${getPercent(values[1]) - getPercent(values[0])}%`,
                     }}
                  />
                  {children}
               </div>
            )}
            renderThumb={({ props }) => <div {...props} className="h-3 w-3 bg-white border rounded-full shadow" />}
         />
      </div>
   );
}
export default forwardRef(PriceSlider);
