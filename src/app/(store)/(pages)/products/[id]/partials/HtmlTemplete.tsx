"use client";
import React from "react";

type Props = {
   html: string;
};
export default function HtmlTemplete({ html }: Props) {
   return (
      <>
         <style jsx>{`
            .html-content {
               font-family: system-ui, sans-serif;
               line-height: 1.7;
               color: #333;
            }
            /* Headings */
            .html-content h1 {
               font-size: 28px;
               font-weight: 700;
               margin: 16px 0;
            }
            .html-content h2 {
               font-size: 24px;
               font-weight: 600;
               margin: 14px 0;
            }
            .html-content h3 {
               font-size: 20px;
               font-weight: 600;
               margin: 12px 0;
            }
            .html-content h4 {
               font-size: 18px;
               font-weight: 500;
               margin: 10px 0;
            }
            .html-content h5 {
               font-size: 16px;
               font-weight: 500;
               margin: 10px 0;
            }
            .html-content h6 {
               font-size: 14px;
               font-weight: 500;
               margin: 8px 0;
            }

            /* Paragraph & Text */
            .html-content p {
               margin: 10px 0;
            }
            .html-content strong {
               font-weight: 600;
            }
            .html-content em {
               font-style: italic;
            }
            .html-content u {
               text-decoration: underline;
            }

            /* Links */
            .html-content a {
               color: #0070f3;
               text-decoration: underline;
               cursor: pointer;
            }

            /* Lists */
            .html-content ul,
            .html-content ol {
               margin: 12px 0;
               padding-left: 22px;
            }
            .html-content li {
               margin-bottom: 6px;
            }

            /* Images */
            .html-content img {
               max-width: 100%;
               height: auto;
               border-radius: 6px;
            }

            /* Tables */
            .html-content table {
               width: 100%;
               border-collapse: collapse;
               margin: 14px 0;
            }
            .html-content th,
            .html-content td {
               border: 1px solid #ddd;
               padding: 8px;
            }
            .html-content th {
               background: #f4f4f4;
               font-weight: 600;
            }

            /* Blockquote */
            .html-content blockquote {
               border-left: 4px solid #ccc;
               margin: 16px 0;
               padding-left: 12px;
               color: #555;
            }

            /* Code blocks */
            .html-content pre {
               background: #f4f4f4;
               padding: 12px;
               border-radius: 6px;
               overflow: auto;
            }
            .html-content code {
               background: #eee;
               padding: 2px 4px;
               border-radius: 4px;
            }

            /* Horizontal line */
            .html-content hr {
               border: 0;
               border-bottom: 1px solid #ddd;
               margin: 20px 0;
            }
         `}</style>
         <div //
            className="html-content"
            dangerouslySetInnerHTML={{ __html: html }}
         />
      </>
   );
}
