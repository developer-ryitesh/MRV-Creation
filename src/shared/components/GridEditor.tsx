"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Editor } from "primereact/editor";

// import CustomEditor from "./CustomEditor";

type GridCell = {
   id: string;
   html: string;
};

type GridRow = {
   id: string;
   spans: number[]; // Tailwind grid col spans that sum to 12
   cells: GridCell[];
};

type Props = {
   value: string; // resulting HTML
   setValue: (value: string) => void;
   noPreset?: boolean;
};

function generateId(prefix: string) {
   return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function GridEditor({ value, setValue, noPreset }: Props) {
   const [rows, setRows] = useState<GridRow[]>([{ id: generateId("row"), spans: [12], cells: [{ id: generateId("cell"), html: "" }] }]);
   const lastEmittedRef = useRef<string | null>(null);
   const dragRowIndex = useRef<number | null>(null);

   const SPAN_CLASS: Record<number, string> = {
      1: "col-span-1",
      2: "col-span-2",
      3: "col-span-3",
      4: "col-span-4",
      5: "col-span-5",
      6: "col-span-6",
      7: "col-span-7",
      8: "col-span-8",
      9: "col-span-9",
      10: "col-span-10",
      11: "col-span-11",
      12: "col-span-12",
   };
   const LAYOUTS: { id: string; spans: number[] }[] = [
      { id: "1", spans: [12] },
      { id: "2", spans: [6, 6] },
      { id: "3", spans: [4, 4, 4] },
      { id: "4", spans: [3, 3, 3, 3] },
      { id: "1-2", spans: [4, 8] },
      { id: "2-1", spans: [8, 4] },
      { id: "1-3", spans: [3, 9] },
      { id: "3-1", spans: [9, 3] },
   ];

   const toHtml = (rowsToRender: GridRow[]) => {
      const html = rowsToRender
         .map((row) => {
            const cells = row.cells.map((cell, idx) => `<div class=\"col-span-${row.spans[idx]}\">${cell.html || ""}</div>`).join("");
            return `<div class=\"grid grid-cols-12 gap-4\">${cells}</div>`;
         })
         .join("");
      return html;
   };

   const updateParent = (updated: GridRow[]) => {
      const html = toHtml(updated);
      lastEmittedRef.current = html;
      setValue(html);
   };

   const convertRawHtml = (data:string)=>{
      return `${data.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;")}`
   }

   const addRow = (colsOrSpans: number | number[]) => {
      const spans = Array.isArray(colsOrSpans) ? colsOrSpans : colsOrSpans === 1 ? [12] : colsOrSpans === 2 ? [6, 6] : colsOrSpans === 3 ? [4, 4, 4] : [3, 3, 3, 3];
      const newRow: GridRow = {
         id: generateId("row"),
         spans,
         cells: Array.from({ length: spans.length }).map(() => ({ id: generateId("cell"), html: "" })),
      };
      setRows((prev) => {
         const next = [...prev, newRow];
         updateParent(next);
         return next;
      });
   };

   const removeRow = (rowId: string) => {
      setRows((prev) => {
         const next = prev.filter((r) => r.id !== rowId);
         updateParent(next);
         return next;
      });
   };

   const changeRowLayout = (rowId: string, spans: number[]) => {
      setRows((prev) => {
         const next = prev.map((r) => {
            if (r.id !== rowId) return r;
            const newCells: GridCell[] = Array.from({ length: spans.length }).map((_, idx) => ({
               id: r.cells[idx]?.id || generateId("cell"),
               html: r.cells[idx]?.html || "",
            }));
            return { ...r, spans, cells: newCells };
         });
         updateParent(next);
         return next;
      });
   };

   useMemo(() => {
      // Seed parent with initial HTML on first mount
      if (!value) updateParent(rows);
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, []);

   useEffect(() => {
      if (!value) return;
      if (lastEmittedRef.current && lastEmittedRef.current === value) return;
      try {
         const container = document.createElement("div");
         container.innerHTML = value;
         const gridNodes = Array.from(container.querySelectorAll("div.grid.grid-cols-12"));
         if (!gridNodes.length) return;
         const parsed: GridRow[] = gridNodes.map((grid) => {
            const childDivs = Array.from(grid.children) as HTMLElement[];
            const spans: number[] = [];
            const cells: GridCell[] = [];
            childDivs.forEach((child) => {
               const spanClass = Array.from(child.classList).find((c) => c.startsWith("col-span-"));
               const span = spanClass ? Number(spanClass.replace("col-span-", "")) : 12;
               spans.push(span);
               cells.push({ id: generateId("cell"), html: child.innerHTML });
            });
            return { id: generateId("row"), spans, cells };
         });
         setRows(parsed);
      } catch (e) {
         // ignore parse errors, keep current rows
      }
      // do not call updateParent here; we are reflecting external value
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [value]);

   const PresetBar = ({ onSelect }: { onSelect: (spans: number[]) => void }) => (
      <div className="flex flex-wrap gap-2">
         {LAYOUTS.map((layout) => (
            <button key={layout.id} type="button" aria-label={`${layout.id} layout`} onClick={() => onSelect(layout.spans)} className="border-none p-1 hover:bg-[#f6f6f7]">
               <div className={`grid grid-cols-12 gap-1 h-[30px] w-[70px]`}>
                  {layout.spans.map((span, i) => (
                     <div key={i} className={`bg-[#bdbfc3] h-full ${SPAN_CLASS[span]}`} />
                  ))}
               </div>
            </button>
         ))}
      </div>
   );

   return (
      <div className="space-y-3">
         {!noPreset && <PresetBar onSelect={(c) => addRow(c)} />}

         {rows.map((row, rowIndex) => (
            <div
               key={row.id}
               className="border rounded overflow-hidden"
               draggable
               onDragStart={() => {
                  dragRowIndex.current = rowIndex;
               }}
               onDragOver={(e) => {
                  e.preventDefault();
               }}
               onDrop={() => {
                  if (dragRowIndex.current === null || dragRowIndex.current === rowIndex) return;
                  setRows((prev) => {
                     const next = [...prev];
                     const [moved] = next.splice(dragRowIndex.current as number, 1);
                     next.splice(rowIndex, 0, moved);
                     updateParent(next);
                     return next;
                  });
                  dragRowIndex.current = null;
               }}>
               <div className="relative flex items-center justify-between px-3 py-2 bg-[#e6e6e7]">
                  <div className="flex items-center gap-2 text-[12px] text-[#202223] cursor-grab">
                     <img src="/icons/drag-icon.svg" alt="drag" className="w-4 h-4 opacity-70" />
                     <span className="opacity-80">Type / to see the available blocks</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <button type="button" aria-label="Remove row" onClick={() => removeRow(row.id)} className="w-6 h-6 rounded-full flex items-center justify-center bg-white border border-[#d72c0d]">
                        <span className="text-[#d72c0d] leading-none">×</span>
                     </button>
                  </div>
               </div>
               <div className={`grid grid-cols-12 gap-3 p-3 bg-[#f6f6f7]`}>
                  {row.cells.map((cell, idx) => (
                     <div key={cell.id} className={`bg-white border ${SPAN_CLASS[row.spans[idx]]}`}>
                        <Editor
                           onTextChange={(event) => {
                              const html = event.textValue;

                              setRows((prev) => {
                                 const next = prev.map((r) => {
                                    if (r.id !== row.id) return r;
                                    const nextCells = r.cells.map((c) => (c.id === cell.id ? { ...c, html } : c));
                                    return { ...r, cells: nextCells };
                                 });
                                 updateParent(next);
                                 return next;
                              });
                           }}
                           value={convertRawHtml(cell.html)}
                           onLoad={(e) => {
                              console.log(e);
                           }}
                        />

                        {/* <CKEditor
                           editor={ClassicEditor as any}
                           data={cell.html}
                           config={{
                              // plugins:[HtmlEmbed],
                              placeholder: "Type / to see the available blocks",
                              toolbar: {
                                 items: [
                                    "heading",
                                    "|",
                                    "bold",
                                    "italic",
                                    "underline",
                                    "link",
                                    "bulletedList",
                                    "numberedList",
                                    "|",
                                    "undo",
                                    "redo",
                                    "htmlEmbed"
                                 ],
                                 shouldNotGroupWhenFull: true,
                              },
                              
                           }}
                           onChange={(event, editor) => {
                              const html = editor.getData();
                              setRows((prev) => {
                                 const next = prev.map((r) => {
                                    if (r.id !== row.id) return r;
                                    const nextCells = r.cells.map((c) => (c.id === cell.id ? { ...c, html } : c));
                                    return { ...r, cells: nextCells };
                                 });
                                 updateParent(next);
                                 return next;
                              });
                           }}
                        /> */}
                     </div>
                  ))}
               </div>
            </div>
         ))}
      </div>
   );
}
