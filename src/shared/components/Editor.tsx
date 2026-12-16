"use client";
import React from "react";

import "./Editor.css";
import dynamic from "next/dynamic";

const CKEditor = dynamic(
  () => import("@ckeditor/ckeditor5-react").then((mod) => mod.CKEditor),
  { ssr: false }
);
const ClassicEditor = dynamic(
   // @ts-ignore
  () => import("@ckeditor/ckeditor5-build-classic").then((mod) => mod.default),
  { ssr: false }
);

type Props = {
   value: string;
   setValue: (value: string) => void;
};
const Editor = ({ value, setValue }: Props) => {
   return (
      <CKEditor //
         editor={ClassicEditor as any}
         data={value}
         config={{
            simpleUpload: {
               uploadUrl: "/upload",
               headers: {
                  Authorization: "Bearer sds",
               },
            },
            language: "en",
            placeholder: "Start typing your content here...",
            toolbar: {
               items: [
                  "heading",
                  "|",
                  "bold",
                  "italic",
                  "underline",
                  "strikethrough",
                  "link",
                  "bulletedList",
                  "numberedList",
                  "|",
                  "indent",
                  "outdent",
                  "|",
                  "imageUpload",
                  "blockQuote",
                  "insertTable",
                  "mediaEmbed",
                  "undo",
                  "redo",
               ],
               shouldNotGroupWhenFull: true,
            },
            removePlugins: [
               "Title", // Optional: remove unwanted plugins
            ],
         }}
         onChange={(event, editor) => {
            const data = editor.getData();
            setValue(data);
         }}
      />
   );
};

export { Editor };
