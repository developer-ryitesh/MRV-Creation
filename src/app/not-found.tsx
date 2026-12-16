export default function NotFoundPage() {
   return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
         <div className="text-center max-w-md">
            <h1 className="text-7xl font-extrabold text-gray-900">404</h1>
            <p className="mt-4 text-xl font-semibold text-gray-800">Page not found</p>
            <p className="mt-2 text-gray-500">Sorry, the page you’re looking for doesn’t exist or has been moved.</p>

            <div className="mt-6 flex justify-center gap-4">
               <a href="/" className="px-5 py-2.5 rounded-md bg-black text-white text-sm font-medium hover:bg-gray-800 transition">
                  Go Home
               </a>
               <button className="px-5 py-2.5 rounded-md border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-100 transition">Go Back</button>
            </div>
         </div>
      </div>
   );
}
