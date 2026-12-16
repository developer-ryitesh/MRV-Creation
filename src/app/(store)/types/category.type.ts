export interface ICategory {
   id: string;
   status: boolean;
   parentId: any;
   slug: string;
   includeInNav: boolean;
   showProducts: boolean;
   position: any;
   createdAt: string;
   updatedAt: string;
   CategoryDescription: ICategoryDescription;
   children: ICategory[];
   categoryAttributes: ICategoryAttribute[];
}

interface ICategoryDescription {
   id: string;
   categoryId: string;
   name: string;
   shortDescription: string;
   description: string;
   image: string;
   metaTitle: string;
   metaKeywords: string;
   metaDescription: string;
   urlKey: any;
   createdAt: string;
   updatedAt: string;
}

interface ICategoryAttribute {
   attributeId: string;
   attributeName: string;
   attributeCode: string;
   type: string;
   isRequired: boolean;
   displayOnFrontEnd: boolean;
   sortOrder: number;
   isFilterable: boolean;
   options: Option[];
}
interface Option {
   optionId?: string;
   optionText: string;
   optionCode: string;
}
