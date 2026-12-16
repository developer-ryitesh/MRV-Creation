"use client";
import React from "react";
import Editor from "./Editor";

interface TextWidgetProps {
   text?: any[] | string;
   content?: string;
   className?: string;
}

export default function TextBlock({ textWidget }: { textWidget: TextWidgetProps }) {
   const { text, content = "", className = "" } = textWidget || {};

   // Handle HTML content from CKEditor (admin panel)

   if (content && typeof content === "string") {
      return (
         <div className={`text-block-widget prose prose-base max-w-none ${className}`}>
            <div dangerouslySetInnerHTML={{ __html: content }} />
         </div>
      );
   }

   // Handle simple text/HTML strings

   if (text && typeof text === "string") {
      return (
         <div className={`text-block-widget prose prose-base max-w-none ${className}`}>
            <div dangerouslySetInnerHTML={{ __html: text }} />
         </div>
      );
   }

   // Handle array of simple strings (HTML content)
   if (text && Array.isArray(text) && typeof text[0] === "string") {
      return (
         <div className={`text-block-widget prose prose-base max-w-none ${className}`}>
            {text.map((htmlContent, index) => (
               <div key={index} dangerouslySetInnerHTML={{ __html: htmlContent }} />
            ))}
         </div>
      );
   }

   // Handle complex Editor format (rows/columns structure from mygoldenshop)
   if (text && Array.isArray(text) && text[0]?.columns) {
      return (
         <div className={`text-block-widget ${className}`}>
            <Editor rows={text} />
         </div>
      );
   }

   // Fallback for empty or invalid content
   return (
      <div className={`text-block-widget ${className}`}>
         <p>No content available</p>
      </div>
   );
}
