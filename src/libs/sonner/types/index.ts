export interface ToastProps {
   id?: string | number;
   title: string;
   type: "ERROR" | "WARN" | "DONE" | "DEFAULT";
   onRefresh?: () => void;
   action?: {
      label: string;
      onClick: () => void;
   };
}
