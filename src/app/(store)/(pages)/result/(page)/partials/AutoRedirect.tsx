import { DigitalTimer } from "@/shared/components";
import React, { useState } from "react";

type Props = {
   onRedirect: () => void;
};
export default function AutoRedirect({ onRedirect }: Props) {
   const [timer, setTimer] = useState(6);
   
   return (
      <p className="text-sm text-gray-600 text-center">
         You will be automatically redirected in{" "}
         <span className="font-semibold text-gray-900">
            <DigitalTimer //
               timer={timer}
               setTimer={setTimer}
               Label={() => <span>{timer}</span>}
               callback={onRedirect}
            />
         </span>{" "}
         seconds.
      </p>
   );
}
