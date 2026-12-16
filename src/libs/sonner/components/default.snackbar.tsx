import { toast as sonnerToast } from "sonner";
import type { ToastProps } from "../types";
import { FaInfoCircle } from "react-icons/fa";
import { FaX } from "react-icons/fa6";
type Props = ToastProps;
export default function DefaultSnackbar(props: Props) {
   return (
      <div className="flex rounded-lg bg-white shadow-lg ring-1 ring-blue-200 w-full md:max-w-[364px] items-center justify-between p-4 border-l-4 border-l-blue-500 relative">
         {/* Icon + Text */}
         <div className="flex items-center gap-3 flex-1">
            <div className="flex-shrink-0">
               <FaInfoCircle className="h-5 w-5 text-blue-500" />
            </div>
            <div className="flex-1">
               <p className="text-sm font-medium text-blue-900">{props.title}</p>
               {/* {props.body && <p className="mt-1 text-xs text-blue-700">{props.body}</p>} */}
            </div>
         </div>
         {/* Action Button (optional) */}
         {props.action && (
            <button
               className="min-w-[70px] ml-3 rounded px-3 py-1 text-xs font-semibold bg-blue-50 text-blue-600 hover:bg-blue-100"
               onClick={() => {
                  props.action?.onClick();
                  sonnerToast.dismiss(props.id);
               }}>
               {props.action.label}
            </button>
         )}
         {/* Close Button */}
         <button
            className="absolute top-2 right-2 p-1 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-500 transition-colors"
            onClick={() => sonnerToast.dismiss(props.id)}
            aria-label="Dismiss toast">
            <FaX className="h-4 w-4" />
         </button>
      </div>
   );
}



