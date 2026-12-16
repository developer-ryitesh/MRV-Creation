"use client";
import { Card, Modal } from "@/shared/components";
import { Button, Radio, Switch, TextField } from "@/shared/ui";
import React, { useEffect, useRef, useState } from "react";
import Select from "react-select";
import { DragEndEvent } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { usePathname } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { IWidget } from "@/app/admin/types/admin-widget.type";
import { DndProvider, RecursiveSortableList } from "@/libs/dnd";
import CategoryForm from "./CategoryForm";
import useCategoriesController from "../../categories/(index)/categories.controller";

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

type Item = {
   id: number;
   name: string;
   children?: Item[];
   link?: string;
   categoryName?: string;
   slug: string;
};

type MenuFormProps = {
   widget?: IWidget;
   onSubmit: (values: any) => Promise<void>;
   loading: boolean;
};

export default function MenuWidgetForm({ widget, onSubmit, loading }: MenuFormProps) {
   const [selectedRoutes, setSelectedRoutes] = useState<string[]>(widget?.route || []);
   const [selectedArea,setSelectedArea] = useState<string[]>(widget?.area||[])
   const [editMenuId, setEditMenuId] = useState<number | null>(null);
   const addMenuModalRef = useRef<any>(null);
   const [newMenu, setNewMenu] = useState({
      name: "",
      link: "",
      categoryName: "",
      childrean: [],
      slug: "",
   });
   const pathname = usePathname();

   let widgetType = "Widget";
   if (pathname.includes("basic-menu")) widgetType = "Menu";

   const categoryListing = useCategoriesController();
   const [list, setList] = useState<Item[]>([]);

   useEffect(() => {
      if (widget?.settings?.menus) {
         try {
            const parsedMenus = JSON.parse(widget.settings.menus);
            if (Array.isArray(parsedMenus)) {
               setList(parsedMenus);
            }
         } catch (err) {
            console.error("Failed to parse menus:", err);
         }
      }
   }, [widget]);

   const handleTopLevelDragEnd = (event: DragEndEvent) => {
      const { active, over } = event;
      if (!over || active.id === over.id) return;
      const oldIndex = list.findIndex((item) => item.id === active.id);
      const newIndex = list.findIndex((item) => item.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
         setList((prev) => arrayMove(prev, oldIndex, newIndex));
      }
   };

   const handleEditItem = (id: number, updated: Item) => {
      setList((prev) => prev.map((elem) => (elem.id === id ? { ...elem, ...updated } : elem)));
   };

   const handleAddItem = (data: Item) => {
      const newItem = {
         ...data,
         id: Date.now(),
         children: [],
      };
      setList((prev) => [...prev, newItem]);
      setEditMenuId(null);
      setNewMenu({ name: "", link: "", categoryName: "", childrean: [], slug: "" });
      addMenuModalRef.current?.setIsOpen(true);
   };

   const handleChild = (data: Item, parentId: number) => {
      const newChild = { ...data, id: Date.now(), children: [] };

      setList((prev) => prev.map((item) => (item.id === parentId ? { ...item, children: [...(item.children || []), newChild] } : item)));
   };

   const handleDeleteItem = (itemId: number) => {
      setList((prev) =>
         prev.filter((item) => {
            return item.id != itemId;
         })
      );
   };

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
                  menus: widget?.settings?.menus || "[]",
               },
            }}
            validationSchema={Yup.object({
               name: Yup.string().required("Name is required"),
               sortOrder: Yup.number().required("Sort order is required"),
            })}
            onSubmit={async (values) => {
               await onSubmit({
                  ...values,
                  sortOrder: Number(values.sortOrder),
                  area: Array.isArray(values.area) ? values.area : [values.area],
                  route: selectedRoutes,
                  settings: {
                     ...values.settings,
                     menus: JSON.stringify(list),
                  },
               });
            }}>
            {({ values, setFieldValue }) => (
               <Form>
                  <div className="grid grid-cols-12 gap-6">
                     {/* Main content */}
                     <div className="col-span-8">
                        user/address
                        <Card heading="Menu widget setting" className="p-4">
                           <div className="px-4">
                              <span className="uppercase text-[12px] font-semibold mt-5 mb-2 block">Menu Items</span>

                              <DndProvider onDragEnd={handleTopLevelDragEnd}>
                                 <RecursiveSortableList
                                    items={list.map((item) => ({
                                       ...item,
                                       id: item.id,
                                    }))}
                                    renderItem={(item, drag) => (
                                       <div className="flex items-center justify-between p-3 border border-dashed mb-2">
                                          <div className="flex items-center gap-2">
                                             <button type="button" {...drag.listeners} className="cursor-move">
                                                <img src="/icons/drag-icon.svg" width={18} />
                                             </button>
                                             <span className="text-sm">{item.name}</span>
                                          </div>

                                          <div className="flex gap-2">
                                             <CategoryForm
                                                patchValues={item}
                                                onSubmit={(updated) => handleEditItem(item.id, updated)}
                                                Trigger={({ onOpen }) => (
                                                   <button type="button" className="text-[#2c6ecb]" onClick={onOpen}>
                                                      Edit
                                                   </button>
                                                )}
                                             />

                                             <CategoryForm
                                                onSubmit={(data) => handleChild(data, item?.id)}
                                                Trigger={({ onOpen }) => (
                                                   <button type="button" className="text-[#2c6ecb]" onClick={onOpen}>
                                                      Add child
                                                   </button>
                                                )}
                                             />

                                             <button type="button" className="text-[#d72c0d]" onClick={() => handleDeleteItem(item.id)}>
                                                Delete
                                             </button>
                                          </div>
                                       </div>
                                    )}
                                 />
                              </DndProvider>

                              {/* Add Menu Item Modal */}
                              <CategoryForm
                                 onSubmit={handleAddItem}
                                 Trigger={({ onOpen }) => (
                                    <button type="button" className="text-[#2c6ecb] text-[14px] mt-3 cursor-pointer" onClick={onOpen}>
                                       Add menu item
                                    </button>
                                 )}
                              />
                           </div>

                           <hr className="my-5 border-t border-gray-300" />

                           <div className="px-4">
                              <span className="uppercase text-[12px] font-semibold mb-2 block">Setting</span>
                              <div>
                                 <span className="text-[14px] block mb-1">Is Main Menu?</span>
                                 <Switch eleSize="sm" />
                                 <p className="text-[14px] text-[#6d7175]">Only main menu will be styled for the mobile view</p>
                              </div>
                              <div className="mt-4">
                                 <Field name="settings.className" as={TextField} label="Custom css classes" placeholder="Custom css classes" />
                              </div>
                           </div>
                        </Card>
                     </div>

                     {/* Sidebar */}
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

                     {/* Footer buttons */}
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
