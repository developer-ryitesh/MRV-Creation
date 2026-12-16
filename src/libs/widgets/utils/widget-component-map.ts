import BasicMenu from "../components/BasicMenu";
import CollectionProducts from "../components/CollectionProducts";
import TextBlock from "../components/TextBlock";

// Helper to transform API widget settings to the correct prop structure for each widget type
export function getWidgetProps(type: string, settings: any) {
   if (type === "Menu") {
      let menus = [];
      try {
         menus = settings.menus ? JSON.parse(settings.menus) : [];
      } catch {}
      return { basicMenuWidget: { ...settings, menus, isMain: true } };
   }
   if (type === "Text block") {
      // Handle both simple content and complex editor structure
      let text = [];
      let content = "";

      // Priority: content (from CKEditor) > text > rows
      if (settings.content) {
         content = settings.content;
      } else if (settings.text) {
         text = Array.isArray(settings.text) ? settings.text : [settings.text];
      } else if (settings.rows) {
         text = settings.rows;
      }

      return { textWidget: { text, content, className: settings.className || "" } };
   }
   if (type === "Collection products") {
      return { collection: settings };
   }
   return settings;
}

export const widgetComponentMap: Record<string, React.ComponentType<any>> = {
   Menu: BasicMenu,
   "Text block": TextBlock,
   "Collection products": CollectionProducts,
};
