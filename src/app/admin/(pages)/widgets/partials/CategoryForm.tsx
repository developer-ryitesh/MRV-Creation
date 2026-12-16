"use client";

import { IFormComponent } from "@/libs/formik";
import { Modal, ModalRef } from "@/shared/components";
import { Button, TextField } from "@/shared/ui";
import React, { ComponentType, useEffect, useRef, useState } from "react";
import useCategoriesController from "../../categories/(index)/categories.controller";

type Item = {
   id?: number;
   name: string;
   link?: string;
   categoryName?: string;
   slug?: string;
   children?: Item[];
};

type Props = IFormComponent<any> & {
   patchValues?: Item | null;
   Trigger: ComponentType<{ onOpen: () => void }>;
};

export default function CategoryForm({ onSubmit, patchValues, Trigger }: Props) {
   const modalRef = useRef<ModalRef>(null);
   const categories = useCategoriesController();

   const [form, setForm] = useState<Item>({
      name: "",
      link: "",
      categoryName: "",
      slug: "",
      children: [],
   });

   /* --------- FIX: Properly load edit values ---------- */
   useEffect(() => {
      if (patchValues) {
         setForm({
            name: patchValues.name || "",
            link: patchValues.link || "",
            categoryName: patchValues.categoryName || "",
            slug: patchValues.slug || "",
            children: patchValues.children || [],
         });
      } else {
         setForm({
            name: "",
            link: "",
            categoryName: "",
            slug: "",
            children: [],
         });
      }
   }, [patchValues]);

   /* -------- UI ---------- */

   return (
      <>
         <Trigger onOpen={() => modalRef.current?.setIsOpen(true)} />

         <Modal ref={modalRef} size="lg" closeable>
            <div className="p-4">
               <h3 className="font-semibold text-lg">{patchValues ? "Edit Menu Item" : "Add Menu Item"}</h3>

               {/* Menu Name */}
               <div className="mt-4">
                  <TextField label="Menu Name" placeholder="Enter menu name" value={form.name} onChange={(e: any) => setForm((prev) => ({ ...prev, name: e.target.value }))} />
               </div>

               {/* Category Select */}
               <div className="mt-4">
                  <label className="block text-sm font-medium mb-1">Select Category</label>

                  <select
                     className="w-full border rounded-md px-3 py-2 text-sm"
                     value={form.link || ""}
                     onChange={(e) => {
                        const id = e.target.value;

                        const selected = categories?.fetchCategories?.data?.find((cat: any) => String(cat.id) === String(id));

                        setForm((prev) => ({
                           ...prev,
                           link: id,
                           categoryName: selected?.CategoryDescription?.name ?? "",
                           slug: selected?.slug || "",
                        }));
                     }}>
                     <option value="">Select a category</option>

                     {categories?.fetchCategories?.data?.map((cat: any) => (
                        <option key={cat.id} value={cat.id}>
                           {cat.CategoryDescription?.name}
                        </option>
                     ))}
                  </select>
               </div>

               {/* Save */}
               <div className="mt-4 flex justify-end">
                  <Button
                     type="button"
                     className="bg-[#008060] text-white py-2 px-4 rounded-sm"
                     onClick={() => {
                        onSubmit(form); // send correct form object
                        modalRef.current?.setIsOpen(false);

                        // FIX: Clear form after adding (only for add mode)
                        if (!patchValues) {
                           setForm({
                              name: "",
                              link: "",
                              categoryName: "",
                              slug: "",
                              children: [],
                           });
                        }
                     }}>
                     Save
                  </Button>
               </div>
            </div>
         </Modal>
      </>
   );
}
