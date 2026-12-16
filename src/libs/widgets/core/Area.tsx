import React from "react";
import { useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { getWidgetProps, widgetComponentMap } from "../utils";
import { WidgetInstance } from "../types";

type CoreComponentType = {
   id?: string;
   sortOrder?: number;
   component: React.ComponentType<any> | { default: React.ComponentType<any> };
   props?: Record<string, any>;
};
interface AreaProps {
   id: string;
   className?: string;
   product?: any;
   coreComponents?: Array<CoreComponentType>;
   wrapper?: React.ElementType;
   wrapperProps?: Record<string, any>;
   noOuter?: boolean;
   components?: Record<string, Record<string, { component: any }>>;
}

export const Area: React.FC<AreaProps> = ({ id, className, product, coreComponents = [], wrapper, wrapperProps, noOuter = false, components = { "*": {} } }) => {
   const { getWidgets } = useAppSelector((state) => state.store.info);

   const widgets: WidgetInstance[] = (getWidgets.data || []).map((w: any) => ({
      ...w,
      areaId: Array.isArray(w.area) ? w.area[0] : w.area,
      component: widgetComponentMap[w.type] || (() => null),
      props: getWidgetProps(w.type, w.settings),
   }));

   const safeWidgets = widgets;
   const areaCoreComponents = coreComponents || [];
   const assignedWidgets: Array<CoreComponentType> = [];

   safeWidgets?.forEach((widget) => {
      if (widget?.area?.includes(id)) {
         assignedWidgets.push({
            id: widget.id,
            sortOrder: widget.sortOrder,
            props: widget?.props,
            component: widget?.component, // already mapped in FrontstoreLayout
         });
      }
   });

   const areaWidgets = components[id] === undefined ? areaCoreComponents.concat(assignedWidgets) : areaCoreComponents.concat(Object.values(components[id])).concat(assignedWidgets);

   const sortedAreaWidgets = areaWidgets.sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

   let WrapperComponent: React.ElementType = React.Fragment;
   if (!noOuter) WrapperComponent = wrapper || "div";
   const areaWrapperProps = !noOuter ? { className: className || "", ...(wrapperProps || {}) } : {};
   return (
      <WrapperComponent {...areaWrapperProps}>
         {sortedAreaWidgets?.map((w, idx) => {
            // @ts-ignore
            const WidgetComponent = w.component.default || w.component;
            return <WidgetComponent key={w.id || idx} {...(w.props || {})} />;
         })}
      </WrapperComponent>
   );
};
