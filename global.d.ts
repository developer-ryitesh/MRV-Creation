//src/global.d.ts
import "formik";
declare module "formik" {
   interface FormikHelpers<Values> {
      callback?: () => void;
   }
}
