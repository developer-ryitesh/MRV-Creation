export interface WidgetInstance {
   id: string;
   areaId: string;
   area:string;
   type?: string;
   sortOrder?: number;
   component: React.ComponentType<any>;
   props?: Record<string, any>;
}
