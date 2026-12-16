import React from "react";

interface EditorProps {
   rows: any[];
}

// Simple Editor component that renders structured content
// This is a simplified version of the complex Editor from mygoldenshop
function RenderEditorJS({ blocks }: { blocks: any[] }) {
   return (
      <div className="prose prose-base max-w-none">
         {blocks?.map((block, index) => {
            switch (block.type) {
               case "paragraph":
                  return <p key={index} dangerouslySetInnerHTML={{ __html: block.data.text }} />;
               case "header":
                  const Tag = `h${block.data.level}` as keyof JSX.IntrinsicElements;
                  return <Tag key={index}>{block.data.text}</Tag>;
               case "list":
                  return (
                     <ul key={index}>
                        {block.data?.items?.map((item: string, idx: number) => (
                           <li key={idx}>{item}</li>
                        ))}
                     </ul>
                  );
               case "quote":
                  return (
                     <blockquote key={index}>
                        <p>&quot;{block.data.text}&quot;</p>
                        {block.data.caption && <cite>- {block.data.caption}</cite>}
                     </blockquote>
                  );
               case "image":
                  return (
                     <div key={index}>
                        <img
                           src={block.data.file.url}
                           alt={block.data.caption || "Image"}
                           style={{
                              border: block.data.withBorder ? "1px solid #ccc" : "none",
                              backgroundColor: block.data.withBackground ? "#f9f9f9" : "transparent",
                              width: block.data.stretched ? "100%" : "auto",
                              display: "block",
                              maxWidth: "100%",
                              margin: "0 auto",
                           }}
                        />
                        {block.data.caption && <p style={{ textAlign: "center", marginTop: "10px" }}>{block.data.caption}</p>}
                     </div>
                  );
               case "raw":
                  return <div key={index} dangerouslySetInnerHTML={{ __html: block.data.html }} />;
               default:
                  return null;
            }
         })}
      </div>
   );
}

export default function Editor({ rows }: EditorProps) {
   return (
      <div className="editor__html">
         {rows?.map((row, index) => {
            // Simple grid classes - you can enhance this based on row.size
            const rowClasses = "grid-cols-12"; // Default 12 column grid
            return (
               <div className={`row__container grid md:${rowClasses} grid-cols-1 gap-8`} key={index}>
                  {row?.columns?.map((column: any, colIndex: number) => {
                     // Simple column classes - you can enhance this based on column.size
                     const columnClasses = `col-span-${column.size || 12}`;
                     return (
                        <div className={`column__container md:${columnClasses} col-span-1`} key={colIndex}>
                           {column.data?.blocks && <RenderEditorJS blocks={column.data?.blocks} />}
                        </div>
                     );
                  })}
               </div>
            );
         })}
      </div>
   );
}
