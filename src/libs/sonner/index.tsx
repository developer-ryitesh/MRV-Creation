import { toast as sonnerToast } from "sonner";
import type { ToastProps } from "./types";
import { DoneSnackbar } from "./components/done.snackbar";
import { WarnSnackbar } from "./components/warn.snackbar";
import DefaultSnackbar from "./components/default.snackbar";
import { ErrorSnackbar } from "./components/error.snackbar";

type Props = Omit<ToastProps, "id">;
function toast(toast: Props) {
   return sonnerToast.custom((id) => {
      switch (toast.type) {
         case "DONE":
            return <DoneSnackbar id={id} {...toast} />;
         case "WARN":
            return <WarnSnackbar id={id} {...toast} />;
         case "ERROR":
            return <ErrorSnackbar id={id} {...toast} />;
         default:
            return <DefaultSnackbar id={id} {...toast} />;
      }
   });
}
export { toast };