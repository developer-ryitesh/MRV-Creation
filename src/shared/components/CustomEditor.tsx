"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css";

// IMPORTANT: default import
const ReactQuill = dynamic(() => import("react-quill"), {
  ssr: false,
});

type Props = {
  value?: string;
  onChange?: (value: string) => void;
};

export default function CustomEditor({ value = "", onChange }: Props) {
  const [content, setContent] = useState(value);

  const handleChange = (html: string) => {
    setContent(html);
    onChange?.(html);
  };

  return (
    <ReactQuill
      theme="snow"
      value={content}
      onChange={handleChange}
    />
  );
}
