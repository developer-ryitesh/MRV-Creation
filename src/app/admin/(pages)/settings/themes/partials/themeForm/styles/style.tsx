import { Field } from "formik";
import { Textarea } from "@/shared/ui";

const placeholder = `/* Add your custom CSS here */
.my-custom-class {
  color: var(--theme-color-primary);
  font-family: var(--theme-font-family-primary);
}

/* Use theme variables for consistency */
.header {
  background-color: var(--theme-header-bg);
  color: var(--theme-header-color);
}`;

export default function StyleSection() {
   return (
      <div>
         <div>
            <Field as={Textarea} rows={12} label="Text muted" name="css" type="text" placeholder={placeholder} />
         </div>
      </div>
   );
}