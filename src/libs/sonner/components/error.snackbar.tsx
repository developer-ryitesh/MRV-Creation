
import { toast as sonnerToast } from "sonner";
import type { ToastProps } from "../types";
import { FiAlertCircle } from "react-icons/fi";
type Props = ToastProps;
export function ErrorSnackbar(props: Props) {
   return (
      <div className="flex rounded-lg bg-white shadow-lg ring-1 ring-red-200 w-full md:max-w-[364px] items-center justify-between p-4 border-l-4 border-l-red-500">
         <div className="flex items-center gap-3">
            <div className="flex-shrink-0">
               <FiAlertCircle className="h-5 w-5 text-red-500" />
            </div>
            <div className="flex-1">
               <p className="text-sm font-medium text-red-900">{props.title}</p>
               {/* <p className="mt-1 text-xs text-red-700">{props.body}</p> */}
            </div>
         </div>
         {props?.action && (
            <div className="min-w-[80px] text-end">
               <button
                  className="rounded bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-100"
                  onClick={() => {
                     props.action?.onClick();
                     sonnerToast.dismiss(props.id);
                  }}>
                  {props.action.label}
               </button>
            </div>
         )}
      </div>
   );
}