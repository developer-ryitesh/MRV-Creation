import { useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { useMediaQuery } from "@/shared/hooks";
import { Button2 } from "@/shared/ui";
import Link from "next/link";
import React from "react";
import { FaCaretDown } from "react-icons/fa";

interface MenuItem {
   id?: string | number;
   name: string;
   link: string;
   slug?: string;
   categoryName?: string;
   children?: MenuItem[];
}

interface BasicMenuWidgetProps {
   menus: MenuItem[];
   isMain: boolean;
   className?: string;
}

export default function BasicMenu({ basicMenuWidget: { menus, isMain, className } }: { basicMenuWidget: BasicMenuWidgetProps }) {
   const [accordionIdx, setAccordionIdx] = React.useState(-1);
   const screen = useMediaQuery();
   const initialPath = typeof window !== "undefined" ? window.location.pathname : "";
   const [currentPath, setCurrentPath] = React.useState(initialPath);
   const { getCmsPages } = useAppSelector((state) => state.store.info);

   React.useEffect(() => {
      if (typeof window !== "undefined") {
         setCurrentPath(window.location.pathname);
      }
   }, []);

   // Combine CMS pages and menu items
   const cmsPages = getCmsPages.data.map((page) => ({
      isShow: page.isShowNav && page.status,
      name: page.cmsPageDescription.name,
      link: page.cmsPageDescription.slug,
      categoryName: "CMS",
      slug: `page/${page.cmsPageDescription.slug}`,
      children: [],
      id: page.id,
   }));

   // Prepare the final menu list
   const menusList = menus.map((menu) => ({
      isShow: true,
      name: menu.name,
      link: menu.link,
      categoryName: menu.categoryName || "Menu",
      slug: menu.slug,
      children: menu.children || [],
      id: menu.id,
   }));

   // Final navigation menus
   const navigationMenus = [...menusList, ...(cmsPages || [])];

   return (
      <>
         {navigationMenus.map((item, index) => {
            if (!item.isShow) return null;
            const isActive = accordionIdx === index;
            const hasChildren = Boolean(item?.children?.length);
            if (screen.lg) {
               return (
                  <div className="group relative" key={item?.id}>
                     <Link href={`/${item.slug}`} className="text-sm block py-2 px-3 uppercase font-medium">
                        <span className="group flex items-center gap-2 cursor-pointer">
                           {item.name}
                           {hasChildren && <FaCaretDown className="transition-transform duration-200 group-hover:rotate-180" />}
                        </span>
                     </Link>
                     {item?.children && item.children.length > 0 && (
                        <ul className="absolute left-0 top-8 mt-1 hidden group-hover:block bg-white shadow-lg rounded-md w-40 py-2 z-50" data-theme-navbar-dropdown>
                           {item.children.map((subItem, subIndex) => (
                              <li key={subIndex}>
                                 <Link href={`/${subItem.slug}`} className="text-sm block py-2 px-3 uppercase font-medium">
                                    {subItem.name}
                                 </Link>
                              </li>
                           ))}
                        </ul>
                     )}
                  </div>
               );
            }
            return (
               <div className="uppercase" key={item?.id}>
                  <div className="flex items-center justify-between">
                     <Button2 href={`/${item.slug}`} variant="link" type="button" size="sm" accent="dark">
                        {item.name}
                     </Button2>
                     {hasChildren && (
                        <button onClick={() => setAccordionIdx(isActive ? -1 : index)}>
                           <FaCaretDown style={{ rotate: isActive ? "180deg" : "0deg" }} />
                        </button>
                     )}
                  </div>
                  {hasChildren && (
                     <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isActive ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                        <div className="flex flex-col items-start p-2">
                           {item.children?.map((menu) => (
                              <React.Fragment key={menu?.id}>
                                 <Button2 href={`/${menu?.slug}`} variant="text" type="button" size="sm" accent="dark">
                                    {menu?.name}
                                 </Button2>
                              </React.Fragment>
                           ))}
                        </div>
                     </div>
                  )}
               </div>
            );
         })}
      </>
   );
}
