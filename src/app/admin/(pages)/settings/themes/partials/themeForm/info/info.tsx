import { Field } from "formik";
import { Textarea, TextField } from "@/shared/ui";

export default function InfoSection() {
   return (
      <div>
         <form className="space-y-4">
            {/* Theme Name */}
            <div>
               <Field as={TextField} label="Theme Name" name="name" />
            </div>
            {/* Description */}
            <div>
               <Field as={Textarea} label="Description" name="description" rows={5} />
            </div>
         </form>
      </div>
   );
}