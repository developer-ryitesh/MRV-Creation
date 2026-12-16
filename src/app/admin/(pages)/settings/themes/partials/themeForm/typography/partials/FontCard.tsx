import { type ReactNode } from "react";
import type { FontType } from "./SelectFont";

type FontCardProps = FontType & { children?: ReactNode };

export default function FontCard({
  type,
  family,
  category,
  url,
  children,
}: FontCardProps) {
  return (
    <div className="bg-gray-100 rounded-2xl p-5 w-full border border-gray-100">
      <link href={url} rel="stylesheet" />
      <h2 className="text-md font-semibold text-gray-800 capitalize">
        {type} : {family}
      </h2>
      <p className="text-xs text-gray-500 mb-2">Category: {category}</p>
      <div className="min-h-[50px]">
        <h1
          className="text-md text-gray-700"
          style={{
            fontFamily: family,
          }}
        >
          The quick brown fox jumps over the lazy dog.
        </h1>
      </div>
      {children && (
        <div className="mt-4 flex gap-3 justify-end">{children}</div>
      )}
    </div>
  );
}