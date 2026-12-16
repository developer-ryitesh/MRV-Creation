import React from "react";
import Link from "next/link";
import { useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { Container } from "./Container";

export function Footer() {
   const { getStore, getCmsPages } = useAppSelector((state) => state.store.info);
   const store = getStore.data;
   return (
      <footer className="bg-gray-800 text-white" data-theme-footer-container>
         <Container className="grid grid-cols-1 md:grid-cols-4 gap-8 py-5" data-theme-footer-grid>
            {/* Company Info */}
            <div>
               <img src={store?.config.storeLogo} alt="" width={60} height={60} />
               <h3 className="text-2xl font-semibold mb-4 capitalize" data-theme-footer-heading>
                  {store?.config?.storeName}
               </h3>
               <p className="text-gray-300 text-sm" data-theme-footer-app-description>
                  {store?.config?.storeDescription}
               </p>
            </div>

            {/* Quick Links */}
            <div>
               <h3 className="text-lg font-semibold mb-4" data-theme-footer-link-heading>
                  Quick Links
               </h3>
               <ul className="space-y-2">
                  <li>
                     <Link href="/frontend/products" className="text-gray-300 hover:text-white text-sm" data-theme-footer-link>
                        Products
                     </Link>
                  </li>
                  <li>
                     <Link href="/frontend/categories" className="text-gray-300 hover:text-white text-sm" data-theme-footer-link>
                        Categories
                     </Link>
                  </li>
                  <li>
                     <Link href="/frontend/about" className="text-gray-300 hover:text-white text-sm" data-theme-footer-link>
                        About Us
                     </Link>
                  </li>
                  <li>
                     <Link href="/frontend/contact" className="text-gray-300 hover:text-white text-sm" data-theme-footer-link>
                        Contact
                     </Link>
                  </li>
               </ul>
            </div>

            {/* Customer Service */}
            <div>
               <h3 className="text-lg font-semibold mb-4" data-theme-footer-link-heading>
                  help and support
               </h3>
               <ul className="space-y-2">
                  {getCmsPages.data.map((page) => {
                     if (!page.isShowFooter || !page.status) return null;
                     return (
                        <li>
                           <Link href={`/page/${page?.cmsPageDescription.slug}`} className="text-gray-300 hover:text-white text-sm" data-theme-footer-link>
                              {page.cmsPageDescription?.name}
                           </Link>
                        </li>
                     );
                  })}
               </ul>
            </div>

            {/* Contact Info */}
            <div>
               <h3 className="text-lg font-semibold mb-4" data-theme-footer-link-heading>
                  Contact Info
               </h3>
               <div className="space-y-2 text-sm text-gray-300">
                  <p data-theme-footer-link>
                     Email: <a href={`mailto:${store?.config?.storeEmail}`}>{store?.config?.storeEmail}</a>
                  </p>
                  <p data-theme-footer-link>
                     Phone: <a href={`tel:${store?.config?.storePhoneNumber}`}>{store?.config?.storePhoneNumber}</a>
                  </p>
                  <p data-theme-footer-link>Address: {store?.config?.storeAddress}</p>
               </div>
            </div>
         </Container>
         {/* Bottom Bar */}
         <div className="border-t border-gray-700 py-3 mt-4 text-center" data-theme-footer-copyright-container>
            <p className="text-gray-300 text-sm" data-theme-footer-copyright-text>
               © {new Date().getFullYear()} {store?.config?.storeName}. All rights reserved.
            </p>
         </div>
      </footer>
   );
}
