export interface IPagination {
   total?: number;
   page?: number;
   totalPages?: number;
   totalCount?: number;
   limit?: number;
}
export type PageProps<TParams = {}, TSearchParams = {}> = {
   params: Promise<TParams>;
   searchParams?: Promise<TSearchParams>;
};
