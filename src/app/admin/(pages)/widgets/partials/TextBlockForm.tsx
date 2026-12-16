"use client";

import { Card, GridEditor } from "@/shared/components";
import { Button, Label, Radio, Textarea, TextField } from "@/shared/ui";
import Select from "react-select";
import React, { useState } from "react";
import { useParams, usePathname } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { IWidget } from "@/app/admin/types/admin-widget.type";
// import CustomEditor from "@/shared/components/CustomEditor";
import { Editor } from 'primereact/editor';
        

const options = [
   { label: "All", value: "all" },
   { label: "catalog search page", value: "catalog search page" },
   { label: "categroy page", value: "categroy page" },
   { label: "product single page", value: "product single page" },
   { label: "cart page", value: "cart page" },
   { label: "checkout page", value: "checkout page" },
   { label: "checkout success page", value: "checkout success page" },
   { label: "static page", value: "static page" },
   { label: "home page", value: "home page" },
   { label: "not found", value: "not found" },
   { label: "static asset", value: "static asset" },
];

const areaOpation = [
   { label: "content", value: "content" },
   { label: "header", value: "header" },
   { label: "main", value: "main" },
];
type TextBlockFormProps = {
   widget?: IWidget;
   onSubmit: (values: any) => Promise<void>;
   loading: boolean;
};

export default function TextBlockWidgetForm({ widget, onSubmit, loading }: TextBlockFormProps) {
   const pathname = usePathname();

   let widgetType = "Widget";
   if (pathname.includes("text-block")) widgetType = "Text block";

   const [selectedRoutes, setSelectedRoutes] = useState<string[]>(widget?.route || []);
   const [selectedArea,setSelectedArea] = useState<string[]>(widget?.area||[])

   return (
      <div className="p-7">
         <Formik
            initialValues={{
               name: widget?.name || "",
               status: widget?.status ?? false,
               type: widget?.type || widgetType,
               route: widget?.route || [],
               area: widget?.area || [],
               sortOrder: widget?.sortOrder || "",
               settings: {
                  className: widget?.settings?.className || "",
                  content: widget?.settings?.content || "",
               },
            }}
            validationSchema={Yup.object({
               name: Yup.string().required("Name is required"),
               sortOrder: Yup.number().required("Sort order is required"),
            })}
            onSubmit={async (values) => {
               console.log(selectedArea)
               await onSubmit({
                  ...values,
                  sortOrder: Number(values.sortOrder),
                  area: selectedArea,
                  route: selectedRoutes,
               });
            }}>
            {({ values, setFieldValue }) => (
               <Form>
                  <div className="grid grid-cols-12 gap-3">
                     <div className="col-span-8">
                        <Card heading="Text block widget setting" className="p-4">
                           <div className="mt-8">
                              <Field name="settings.className" as={TextField} label="Custom css classes" placeholder="Custom css classes" />
                           </div>
                           <div className="mt-3">
                              <Label>Content</Label>
                              <Field name="settings.content">
                                
                                 {({ field, form }: any) => 
                                  <GridEditor
                                    value={field.value}
                                    setValue={(value) => {
                                       console.log("value from CK  editor",value)
                                    form.setFieldValue("settings.content", value);
                                    }}
                                    noPreset
                                                         />
                              //    <Textarea cols={5} rows={20} value={field.value || ""} onChange={(e) => form.setFieldValue("settings.content", e.target.value)} />
                              }
                              </Field>
                           </div>
                        </Card>
                     </div>

                     <div className="col-span-4">
                        <Card className="p-4">
                           <div>
                              <Field name="name" as={TextField} label={<span className="uppercase text-[12px] font-semibold mb-2 block">Name</span>} placeholder="Name" />
                              <ErrorMessage name="name" component="div" className="text-red-500 text-sm" />
                           </div>

                           <hr className="border-t border-gray-300 my-4" />

                           <div>
                              <span className="uppercase text-[12px] font-semibold block mb-3">Status</span>
                              <Radio label="Disabled" checked={values.status === false} onChange={() => setFieldValue("status", false)} />
                              <div className="my-2" />
                              <Radio label="Enabled" checked={values.status === true} onChange={() => setFieldValue("status", true)} />
                           </div>

                           <hr className="border-t border-gray-300 my-4" />

                           <label className="uppercase text-[12px] font-semibold mb-2 block">Area</label>

                           <Select
                              isMulti
                              hideSelectedOptions
                              options={areaOpation}
                              value={areaOpation.filter((opt) => selectedArea.includes(opt.value))}
                              onChange={(list) => {
                                 console.log("list",list)
                                 const li = list?.map((item) => item?.value) || [];
                                 const lis = li.pop() || [];
                                 console.log(lis)
                                 setSelectedArea(lis as [] || []);
                              }}
                           />

                           <hr className="border-t border-gray-300 my-4" />

                           <label className="uppercase text-[12px] font-semibold mb-2 block">Page</label>
                           <Select
                              isMulti
                              hideSelectedOptions
                              options={options}
                              placeholder="Select routes"
                              value={options.filter((opt) => selectedRoutes.includes(opt.value))}
                              onChange={(list) => {
                                 const li = list?.map((item) => item?.value) || [];
                                 setSelectedRoutes(li);
                              }}
                           />

                           <hr className="border-t border-gray-300 my-4" />

                           <Field name="sortOrder" as={TextField} label={<span className="uppercase text-[12px] font-semibold mb-2 block">Sort Order</span>} placeholder="Sort order" />
                           <ErrorMessage name="sortOrder" component="small" className="text-red-500 text-sm" />
                        </Card>
                     </div>

                     <div className="col-span-12">
                        <hr className="mb-3 border-t-1 border-[#e1e3e5]" />
                        <div className="flex justify-between items-center">
                           <Button type="reset" className="border-2 border-[#d72c0d] py-2 px-4 text-[#d72c0d] text-[14px] rounded-sm font-semibold cursor-pointer">
                              Cancel
                           </Button>
                           <Button type="submit" className="bg-[#008060] text-white py-2 px-4 rounded-sm text-[14px] font-semibold cursor-pointer" loading={loading}>
                              Save
                           </Button>
                        </div>
                     </div>
                  </div>
               </Form>
            )}
         </Formik>
      </div>
   );
}
