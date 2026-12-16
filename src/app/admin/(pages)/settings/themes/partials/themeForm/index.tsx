import ColorSection from "./colors/color";
import InfoSection from "./info/info";
import TypographySection from "./typography/typography";
import StyleSection from "./styles/style";
import { Button } from "@/shared/ui";
import { useRef, useState, type ComponentType } from "react";
import { Form, Formik } from "formik";
import { OffCanvas, OffCanvasRef, TabGroup } from "@/shared/components";

const initialValues = {
   name: "",
   description: "",
   typography: {
      primary: {
         name: "",
         family: "",
         category: "",
         url: "",
      },
      secondary: {
         name: "",
         family: "",
         category: "",
         url: "",
      },
   },
   colors: {
      primary: "",
      secondary: "",
      accent: "",
      background: "",
      surface: "",
      border: "",
      text: {
         primary: "",
         secondary: "",
         muted: "",
      },
   },
   css: "",
};
export type SettingFieldsType = typeof initialValues;

type Props = {
   loading?: boolean;
   patchValue?: any;
   onSubmit: (value: any) => void;
   Trigger?:
      | ComponentType<{
           setOpen: React.Dispatch<React.SetStateAction<boolean>>;
        }>
      | undefined;
};

export default function SettingsForm({ Trigger, onSubmit, loading, patchValue }: Props) {
   const [fields] = useState<SettingFieldsType>(Boolean(patchValue) ? patchValue : initialValues);
   const offCanvasRef = useRef<OffCanvasRef>(null);
   return (
      <>
         {Trigger && <Trigger setOpen={() => offCanvasRef.current?.toggle()} />}
         <OffCanvas ref={offCanvasRef} width="50%">
            <div className="p-3">
               <Formik enableReinitialize initialValues={Boolean(patchValue) ? patchValue : fields} onSubmit={onSubmit}>
                  <Form>
                     <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-medium">New Themes</h3>
                        <Button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-md" loading={loading}>
                           Save Change
                        </Button>
                     </div>
                     <TabGroup
                        tabs={[
                           { label: "Info", content: <InfoSection /> },
                           { label: "Colors", content: <ColorSection /> },
                           { label: "Typography", content: <TypographySection /> },
                           { label: "Style", content: <StyleSection /> },
                        ]}
                     />
                  </Form>
               </Formik>
            </div>
         </OffCanvas>
      </>
   );
}
