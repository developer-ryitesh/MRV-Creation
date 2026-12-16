"use client";

import { Card } from "@/shared/components";
import * as Yup from "yup";
import { Button, Radio, TextField } from "@/shared/ui";
import React, { useState } from "react";
import { MdArrowBackIosNew, MdArrowForwardIos } from "react-icons/md";
import Select from "react-select";
import { useParams, usePathname } from "next/navigation";
import { GoCheck } from "react-icons/go";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { IWidget } from "@/app/admin/types/admin-widget.type";
import useCollectionsController from "../../collections/(index)/collections.controller";

const pageOptions = [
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

type CollectionWidgetFormProps = {
   widget?: IWidget;
   onSubmit: (data: any) => Promise<void>;
   loading: boolean;
};

export default function CollectionWidgetForm({ widget, onSubmit, loading }: CollectionWidgetFormProps) {
   const pathname = usePathname();
   let widgetType = "Widget";
   if (pathname.includes("collection-products")) widgetType = "Collection products";
   if (pathname.includes("text-block")) widgetType = "Text block";
   if (pathname.includes("basic-menu")) widgetType = "Menu";

   const ctrl = useCollectionsController();
   const { id } = useParams();

   const [selectedRoutes, setSelectedRoutes] = useState<string[]>(widget?.route || []);
   const [selectedArea, setSelectedArea] = useState<string[]>(widget?.area || []);

   return (
      <div className="p-7">
         <Formik
            initialValues={{
               name: widget?.name || "",
               status: widget?.status || false,
               type: widget?.type || widgetType,
               route: widget?.route || [],
               area: widget?.area || [],
               sortOrder: widget?.sortOrder || "",
               settings: {
                  settings: widget?.settings?.settings || "",
                  className: widget?.settings?.className || "",
                  collectionId: widget?.settings?.collections?.[0] || "",
               },
            }}
            validationSchema={Yup.object({
               name: Yup.string().required("Name is required"),
               sortOrder: Yup.number().required("Sort order is required"),
               settings: Yup.object({
                  collectionId: Yup.string().required("Please select a collection"),
               }),
            })}
            onSubmit={async (values) => {
               await onSubmit({
                  ...values,
                  sortOrder: Number(values.sortOrder),
                  area: Array.isArray(values.area) ? values.area : [values.area],
                  route: selectedRoutes,
                  settings: {
                     ...values.settings,
                     collections: values.settings.collectionId ? [values.settings.collectionId] : [],
                  },
               });
            }}>
            {({ values, setFieldValue }) => (
               <Form>
                  <div className="grid grid-cols-12 gap-3">
                     <div className="col-span-12"></div>

                     <div className="col-span-8">
                        <Card heading="Collection products widget setting" className="p-4">
                           <div className="mt-8 px-4">
                              <div className="mb-4">
                                 <span className="uppercase text-[12px] font-semibold mb-2 block">Select a collection</span>
                              </div>

                              <div>
                                 {ctrl.getCollection?.data?.map((item, idx) => {
                                    const isHr = ctrl.getCollection.data?.length - 1 > idx;
                                    const isSelected = values.settings.collectionId === item.id;

                                    return (
                                       <React.Fragment key={`CollectionWidget-${item.id}`}>
                                          <div className="flex justify-between items-center">
                                             <div className="text-[14px]">{item.name}</div>
                                             <button
                                                type="button"
                                                onClick={() => {
                                                   setFieldValue("settings.collectionId", item.id);
                                                }}
                                                className={`flex items-center gap-2 text-[14px] py-[7px] px-[16px] border rounded-sm font-semibold cursor-pointer ${
                                                   isSelected ? "border-green-500 text-green-500" : "border-gray-300"
                                                }`}>
                                                {isSelected && <GoCheck size={16} />}
                                                {isSelected ? "Selected" : "Select"}
                                             </button>
                                          </div>
                                          {isHr && <hr className="border-t border-gray-300 my-2" />}
                                       </React.Fragment>
                                    );
                                 })}
                                 <ErrorMessage name="settings.collectionId" component="div" className="text-red-500 text-sm" />
                              </div>

                              <div className="mt-2 max-w-[210px]">
                                 <Field name="settings.settings" as={TextField} label={<span className="uppercase text-[12px] font-semibold mb-2 block">Number of products to display</span>} />
                              </div>

                              <div className="flex items-center gap-2 mt-6 mb-4">
                                 <span className="text-[14px] text-gray-800">4 of 4</span>
                                 <button type="button" className="border border-gray-300 text-gray-300 p-1 cursor-pointer">
                                    <MdArrowBackIosNew size={12} />
                                 </button>
                                 <button type="button" className="border border-gray-300 text-gray-300 p-1 cursor-pointer">
                                    <MdArrowForwardIos size={12} />
                                 </button>
                              </div>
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
                                 const li = list?.map((item) => item?.value) || [];
                                 const lis = li.pop() || [];
                                 setSelectedArea(lis as [] || []);
                              }}
                           />

                           <hr className="border-t border-gray-300 my-4" />

                           <label className="uppercase text-[12px] font-semibold mb-2 block">Page</label>
                           <Select
                              isMulti
                              hideSelectedOptions
                              options={pageOptions}
                              value={pageOptions.filter((opt) => selectedRoutes.includes(opt.value))}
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
                  </div>

                  <hr className="mb-3 border-t-1 border-[#e1e3e5]" />

                  <div className="flex justify-between items-center">
                     <Button type="reset" className="border-2 border-[#d72c0d] py-2 px-4 text-[#d72c0d] text-[14px] rounded-sm font-semibold cursor-pointer">
                        Cancel
                     </Button>
                     <Button type="submit" className="bg-[#008060] text-white py-2 px-4 rounded-sm text-[14px] font-semibold cursor-pointer" loading={loading}>
                        Save
                     </Button>
                  </div>
               </Form>
            )}
         </Formik>
      </div>
   );
}
