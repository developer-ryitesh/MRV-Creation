import { Button2 } from "@/shared/ui";

export function NotFound() {
   return (
      <div className="flex h-[90vh] flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 text-center px-4">
         <h1 className="text-7xl font-extrabold text-primary mb-4">404</h1>
         <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 dark:text-gray-200 mb-2">Page Not Found</h2>
         <p className="text-gray-600 dark:text-gray-400 mb-6">Sorry, the page you’re looking for doesn’t exist.</p>
         <Button2 href="/" className="inline-block rounded-xl bg-primary px-5 py-3 text-white font-medium shadow hover:bg-primary/90 transition" replace>
            Go Back Home
         </Button2>
      </div>
   );
}
