import { useAppDispatch, useAppSelector } from "@/libs/redux/hooks/hooks.redux";
import { adminDashboardService } from "@/app/admin/services/admin-dashborad.service";

import { useEffect } from "react";

export default function useDashboardControllers() {
   const { fetchDailySaleStatistics, fetchWeeklySaleStatistics, fetchMonthlySaleStatistics, fetchTotalSalesData, fetchBestSaleingProduct } = useAppSelector((state) => state.admin.dashboard);
   const dispatch = useAppDispatch();
   
   useEffect(() => {
      dispatch(adminDashboardService.fetchDailySaleStatistics.api());
      dispatch(adminDashboardService.fetchWeeklySaleStatistics.api());
      dispatch(adminDashboardService.fetchMonthlySaleStatistics.api());
      dispatch(adminDashboardService.fetchTotalSales.api());
      dispatch(adminDashboardService.fetchBestSellingProduct.api());

      return () => {};
   }, []);

   return {
      dailySalesData: fetchDailySaleStatistics.data,
      weeklySalesData: fetchWeeklySaleStatistics.data,
      monthlySalesData: fetchMonthlySaleStatistics.data,
      totalSalesData: fetchTotalSalesData.data,
      isDailyLoading: fetchDailySaleStatistics.isLoading,
      isWeeklyLoading: fetchWeeklySaleStatistics.isLoading,
      isMonthlyLoading: fetchDailySaleStatistics.isLoading,
      isTotalLoading: fetchTotalSalesData.isLoading,
      bestSellingProduct: fetchBestSaleingProduct.data,
   };
}
