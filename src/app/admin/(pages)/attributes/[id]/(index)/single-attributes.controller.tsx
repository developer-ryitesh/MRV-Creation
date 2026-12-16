import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { adminAttributeService } from "@/app/admin/services/admin-attribute.service";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AttributeFormState } from "../partials/AttributeForm";

export default function useSingleAttributesController({ id }: { id: string }) {
   const { getSingleAttribute, getGroups, updateAttribute, createAttribute } = useAppSelector((state) => state.admin.attribute);
   const dispatch = useAppDispatch();
   const isEdit = id !== "new";
   const router = useRouter();

   const onUpdateSubmit = async (body: AttributeFormState) => {
      try {
         const attributeOption = ["select", "multiSelect"].includes(body.type)
            ? (body.attributeOption || [])
                 .filter((opt) => opt.optionText?.trim())
                 .map((opt) => ({
                    id: opt.id || undefined,
                    attributeCode: body.attributeCode,
                    optionText: opt?.optionText?.trim(),
                 }))
            : [];

         if (["select", "multiSelect"].includes(body.type) && attributeOption.length === 0) {
            attributeOption.push({
               attributeCode: body.attributeCode,
               optionText: "Default Option",
               id: undefined,
            });
         }

         const payload = {
            id: getSingleAttribute.data?.id,
            attributeName: body.attributeName,
            attributeCode: body.attributeCode,
            type: body.type,
            isRequired: Boolean(body.isRequired),
            isFilterable: Boolean(body.isFilterable),
            displayOnFrontEnd: Boolean(body.displayOnFrontEnd),
            sortOrder: Number(body.sortOrder),
            groups: (body.groupIds || []).map((id) => {
               const group = getGroups?.data?.find((g) => g.id === id);
               return {
                  id,
                  groupName: group?.groupName || "",
               };
            }),
            attributeOption,
         };

         await dispatch(adminAttributeService.updateAttribute.api(payload)).unwrap();
         router.replace("/admin/attributes");
      } catch (error) {
         console.error(error);
      }
   };

   const onCreateSubmit = async (body: any) => {
      try {
         let payload = {
            ...body,
            displayOnFrontEnd: Boolean(body?.displayOnFrontEnd),
            isFilterable: Boolean(body?.isFilterable),
            isRequired: Boolean(body?.isRequired),
            attributeOption: body?.attributeOption?.map((attr: { optionText: string }) => ({
               attributeCode: body?.attributeCode,
               optionText: attr?.optionText,
            })),
            sortOrder: Number(body?.sortOrder),
         };
         await dispatch(adminAttributeService.createAttribute.api(payload)).unwrap();
         router.replace("/admin/attributes");
      } catch (error) {
         return;
      }
   };

   useEffect(() => {
      if (id !== "new") {
         dispatch(adminAttributeService.getSingleAttribute.api(id));
      }
      return () => {};
   }, [id]);

   return {
      onCreateSubmit,
      onUpdateSubmit,
      isFetching: getSingleAttribute.isLoading,
      getSingleAttribute,
      updateAttribute,
      createAttribute,
      isEdit,
   };
}
