import { useFormikContext } from "formik";
import type { SettingFieldsType } from "..";
import SelectFont, { type FontType } from "./partials/SelectFont";
import FontCard from "./partials/FontCard";

export default function TypographySection() {
   const formik = useFormikContext<SettingFieldsType>();
   const fields = formik.values;

   const applyFont = (SelectFont: FontType) => {
      const { type, ...font } = SelectFont;
      formik.setFieldValue("typography", {
         ...formik.values.typography,
         [type]: font,
      });
   };

   const primary = fields.typography?.primary;
   const secondary = fields.typography?.secondary;
   return (
      <div className="flex flex-col gap-3">
         {/* Primary Font */}
         {primary?.name ? (
            <FontCard type="primary" {...primary}>
               <SelectFont title="Change" onSelect={(selectd) => applyFont({ ...selectd, type: "primary" })} />
            </FontCard>
         ) : (
            <div>
               <SelectFont title="Add Primary Font" onSelect={(selectd) => applyFont({ ...selectd, type: "primary" })} noData />
            </div>
         )}

         {/* Secondary Font */}
         {fields.typography?.secondary?.name ? (
            <FontCard type="secondary" {...secondary}>
               <SelectFont title="Change" onSelect={(selectd) => applyFont({ ...selectd, type: "secondary" })} />
            </FontCard>
         ) : (
            <div>
               <SelectFont title="Add Secondary Font ( optional )" onSelect={(selectd) => applyFont({ ...selectd, type: "secondary" })} noData />
            </div>
         )}
      </div>
   );
}