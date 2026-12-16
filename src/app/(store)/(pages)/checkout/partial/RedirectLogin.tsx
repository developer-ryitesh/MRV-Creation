import { Card } from "@/shared/components";
import { Button, Button2 } from "@/shared/ui";
import React from "react";

export default function RedirectLogin() {
   return (
      <Card className="p-4">
         <h2 className="text-2xl mb-3">Contact information</h2>
         <p className="text-sm block">
            Already have an account?{" "}
            <Button2
               href="/auth/login?redirect=/checkout"
               // className="text-blue-400 hover:underline"size="md"
               size="sm"
               variant="link"
               accent="primary">
               Login
            </Button2>
         </p>
         <div className="mt-5 text-end">
            <Button2
               href="/"
               // className="text-sm p-4 bg-blue-500 text-white"
               size="md"
               variant="default"
               accent="primary"
               replace>
               Continue to shipping
            </Button2>
         </div>
      </Card>
   );
}
