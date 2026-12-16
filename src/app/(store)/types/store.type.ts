import { PAYMENT_METHODS } from "../../account/constants/payment.constant";

interface ITheme {
   id: string;
   name: string;
   description: string;
   isActive: boolean;
   author: string;
   version: string;
   previewUrl: string;
   createdAt: string;
   updatedAt: string;
   config: {
      css: string;
      name: string;
      colors: {
         text: Text;
         accent: string;
         border: string;
         primary: string;
         surface: string;
         secondary: string;
         background: string;
      };
      typography: {
         primary: {
            url: string;
            name: string;
            family: string;
            category: string;
         };
         secondary: {
            url: string;
            name: string;
            family: string;
            category: string;
         };
      };
      description: string;
   };
}

//
interface IStore {
   config: IConfig;
   theme?: ITheme;
}
interface IConfig {
   storeDescription: string;
   storeEmail: string;
   storeCity: string;
   storeName: string;
   storeAddress: string;
   storePostalCode: string;
   storeCountry: string;
   isJson: string;
   storeLogo: string;
   storePhoneNumber: string;
   storeProvince: string;
}

interface ICMSPage {
   id: string;
   status: boolean;
   isShowFooter: boolean;
   isShowNav: boolean;
   createdAt: string;
   updatedAt: string;
   cmsPageDescription: {
      id: string;
      cmsPageId: string;
      slug: string;
      urlKey: string;
      name: string;
      content: string;
      metaTitle: string;
      metaKeywords: string;
      metaDescription: string;
   };
}

export type { IStore, ITheme, ICMSPage };
