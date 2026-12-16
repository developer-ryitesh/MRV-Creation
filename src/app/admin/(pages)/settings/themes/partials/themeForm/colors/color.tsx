import { Field, useFormikContext } from "formik";
import type { SettingFieldsType } from "..";
import { TextField } from "@/shared/ui";

export default function ColorSection() {
  const formik = useFormikContext<SettingFieldsType>();
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Primary Colors */}
        <div>
          <h4 className="font-medium mb-3">Primary Colors</h4>
          <div className="space-y-3">
            <div>
              <Field
                label="Primary"
                as={TextField}
                name="colors.primary"
                type="text"
                suffix={
                  <input
                    {...formik.getFieldProps("colors.primary")}
                    type="color"
                    className="w-6 h-6"
                  />
                }
              />
            </div>
            <div>
              <Field
                label="Secondary"
                as={TextField}
                name="colors.secondary"
                type="text"
                suffix={
                  <input
                    {...formik.getFieldProps("colors.secondary")}
                    type="color"
                    className="w-6 h-6"
                  />
                }
              />
            </div>
            <div>
              <div>
                <Field
                  label="Accent"
                  as={TextField}
                  name="colors.accent"
                  type="text"
                  suffix={
                    <input
                      {...formik.getFieldProps("colors.accent")}
                      type="color"
                      className="w-6 h-6"
                    />
                  }
                />
              </div>
            </div>
          </div>
        </div>

        {/* Background Colors */}
        <div>
          <h4 className="font-medium mb-3">Background Colors</h4>
          <div className="space-y-3">
            <div>
              <Field
                label="Background"
                as={TextField}
                name="colors.background"
                type="text"
                suffix={
                  <input
                    {...formik.getFieldProps("colors.background")}
                    type="color"
                    className="w-6 h-6"
                  />
                }
              />
            </div>
            <div>
              <Field
                label="Surface"
                as={TextField}
                name="colors.surface"
                type="text"
                suffix={
                  <input
                    {...formik.getFieldProps("colors.surface")}
                    type="color"
                    className="w-6 h-6"
                  />
                }
              />
            </div>
            <div>
              <Field
                label="Border"
                as={TextField}
                name="colors.border"
                type="text"
                suffix={
                  <input
                    {...formik.getFieldProps("colors.border")}
                    type="color"
                    className="w-6 h-6"
                  />
                }
              />
            </div>
          </div>
        </div>

        {/* Text Colors */}
        <div>
          <h4 className="font-medium mb-3">Text Colors</h4>
          <div className="space-y-3">
            <div>
              <div>
                <Field
                  label="Text primary"
                  as={TextField}
                  name="colors.text.primary"
                  type="text"
                  suffix={
                    <input
                      {...formik.getFieldProps("colors.text.primary")}
                      type="color"
                      className="w-6 h-6"
                    />
                  }
                />
              </div>
            </div>
            <div>
              <Field
                label="Text secondary"
                as={TextField}
                name="colors.text.secondary"
                type="text"
                suffix={
                  <input
                    {...formik.getFieldProps("colors.text.secondary")}
                    type="color"
                    className="w-6 h-6"
                  />
                }
              />
            </div>
            <div>
              <Field
                label="Text muted"
                as={TextField}
                name="colors.text.muted"
                type="text"
                suffix={
                  <input
                    {...formik.getFieldProps("colors.text.muted")}
                    type="color"
                    className="w-6 h-6"
                  />
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}