"use client";

import { Card, Loading, PageHeader } from "@/shared/components";
import { Button } from "@/shared/ui";
import Link from "next/link";
import SettingsForm from "./partials/themeForm";
import useThemeController from "./theme.controller";
import { truncate } from "@/shared/pipes";

export default function ThemePage() {
   const ctrl = useThemeController();
   return (
      <>
         <PageHeader
            heading="Create Theme"
            extra={
               <SettingsForm
                  loading={ctrl.createTheme.isLoading}
                  onSubmit={ctrl.onCreateTheme}
                  Trigger={({ setOpen }) => (
                     <button onClick={() => setOpen(true)} className="bg-[#008060] text-white py-2 px-4 m-1.5  rounded-sm text-[14px] font-semibold">
                        Create new Theme
                     </button>
                  )}
               />
            }
         />
         {ctrl.getAllTheme.isLoading ? (
            <Loading />
         ) : (
            <div>
               <Card className="p-4 mt-3" heading={<span className="pl-3">Themes</span>}>
                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
                     {ctrl.getAllTheme?.data?.map((theme, idx: number) => {
                        const active = theme?.isActive;
                        return (
                           <Card key={`theme-${idx + 1}`} className={`overflow-hidden relative ${[active ? "boder border-[2px] border-green-600" : ""].join(" ")}`}>
                              {active && (
                                 <span className="absolute top-2 right-2">
                                    <span className="bg-green-300 text-green-600 px-4 py-1 rounded-full">active</span>
                                 </span>
                              )}
                              <img src="https://themify.me/wp-content/product-img/landing.jpg" alt="" className="h-[180px] w-full object-fill" />

                              <div className="px-5 py-3 mt-2">
                                 <div className="flex justify-between items-center">
                                    <span className="bg-gray-200 text-gray-500 px-4 py-0.5 rounded-sm text-xs font-semibold">Modern</span>
                                    <div className="flex items-center gap-2">
                                       {!active && (
                                          <Button onClick={() => ctrl.onActivateTheme(theme.id)} className="bg-blue-500 px-3 py-1 text-xs text-white w-full rounded-full cursor-pointer" type="button">
                                             Activate
                                          </Button>
                                       )}
                                    </div>
                                 </div>
                                 <div className="my-3">
                                    <Link href={"/"} className="text-lg font-semibold hover:underline">
                                       Default UI
                                    </Link>
                                    <p className="text-xs text-gray-500">{truncate("Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, vitae...", 60)}</p>
                                 </div>
                                 <SettingsForm
                                    loading={ctrl.createTheme.isLoading}
                                    onSubmit={(value) => {
                                       ctrl.onUpdateTheme(value, theme.id);
                                    }}
                                    patchValue={theme.config}
                                    Trigger={({ setOpen }) => (
                                       <button onClick={() => setOpen(true)} className="bg-[#008060] text-white py-2 px-4 m-1.5  rounded-sm text-[14px] font-semibold">
                                          Edit
                                       </button>
                                    )}
                                 />
                              </div>
                              {/*  */}
                           </Card>
                        );
                     })}
                  </div>
               </Card>
            </div>
         )}
      </>
   );
}
