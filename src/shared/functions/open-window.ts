type OpenWindowOptions = {
   url: string;
   redirectUrl?: string;
   name?: string;
   width?: number;
   height?: number;
};

export function openWindow({ url, redirectUrl, name = "AppWindow", width = 500, height = 650 }: OpenWindowOptions) {
   if (!url) return;

   const left = window.screenX + (window.outerWidth - width) / 2;
   const top = window.screenY + (window.outerHeight - height) / 2;

   window.open(url, name, `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`);

   if (redirectUrl) {
      window.location.href = redirectUrl;
      // Next.js alternative: router.push(redirectUrl)
   }
}
