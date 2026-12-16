export const formatNumber = (num: number | string | null) => {
   if (!num) {
      return "";
   }
   if (typeof num === "string") {
      return Number(num).toLocaleString("en-IN");
   }
   return num?.toLocaleString("en-IN");
};
