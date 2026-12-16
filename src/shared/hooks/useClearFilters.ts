import { useCallback } from "react";
import { useRouter } from "next/navigation";

/**
 * Common hook to generate a clearAll function for admin listing pages.
 * @param debounce - The debounce object from useDebounce (must have setSearchKey)
 * @param fetchAction - The redux fetch action to call for default data
 * @param basePath - The route to navigate to (e.g. "/admin/products")
 * @param dispatch - Redux dispatch function
 */
export function useClearFilters({ debounce, fetchAction, basePath, dispatch }: {
  debounce: { setSearchKey?: (v: string) => void };
  fetchAction: (params: string) => any;
  basePath: string;
  dispatch: any;
}) {
  const router = useRouter();

  const clearAll = useCallback(() => {
    if (debounce && typeof debounce.setSearchKey === 'function') {
      debounce.setSearchKey("");
    }
    router.push(basePath);
    dispatch(fetchAction(""));
  }, [debounce, fetchAction, basePath, dispatch, router]);

  return clearAll;
}
