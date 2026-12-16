"use client";

import { useParams } from "next/navigation";
import useWidgetsController from "../../(index)/widgets.controller";
import { Loading, PageHeader } from "@/shared/components";
import MenuWidgetForm from "../../partials/MenuForm";
import CollectionWidgetForm from "../../partials/CollectionProductForm";
import TextBlockWidgetForm from "../../partials/TextBlockForm";

export default function WidgetEditView() {
   const { id } = useParams();
   const ctrl = useWidgetsController();

   const widgets = ctrl.widgets;

   if (ctrl.isfetching) {
      return <Loading className="h-[200px]" />;
   }

   const widget = widgets?.find((w) => w.id === id);

   if (!widget) {
      return <div>Widget not found</div>;
   }

   const widgetFormMap: Record<string, JSX.Element> = {
      Menu: <MenuWidgetForm widget={widget} onSubmit={ctrl.onSubmit} loading={ctrl.isUpdating} />,
      "Collection products": <CollectionWidgetForm widget={widget} onSubmit={ctrl.onSubmit} loading={ctrl.isUpdating} />,
      "Text block": <TextBlockWidgetForm widget={widget} onSubmit={ctrl.onSubmit} loading={ctrl.isUpdating} />,
   };

   return (
      <>
         <PageHeader backLink="/admin/widgets" heading={`${widget.type} widget setting`} />

         {widgetFormMap[widget.type] || <div>Form for this widget type not available</div>}
      </>
   );
}
