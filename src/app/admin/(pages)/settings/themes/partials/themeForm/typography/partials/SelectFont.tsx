import { Modal } from "@/shared/components";
import { Button } from "@/shared/ui";
import { useState, useEffect, useRef } from "react";

export type FontType = {
  type: "primary" | "secondary";
  name: string;
  family: string;
  category: string;
  url?: string;
};
const googleFonts: Omit<FontType, "url" | "type">[] = [
  { name: "Inter", family: "Inter", category: "Sans-serif" },
  { name: "Roboto", family: "Roboto", category: "Sans-serif" },
  { name: "Open Sans", family: "Open Sans", category: "Sans-serif" },
  { name: "Lora", family: "Lora", category: "Serif" },
  { name: "Playfair Display", family: "Playfair Display", category: "Serif" },
  { name: "Montserrat", family: "Montserrat", category: "Sans-serif" },
  { name: "Poppins", family: "Poppins", category: "Sans-serif" },
  { name: "Source Code Pro", family: "Source Code Pro", category: "Monospace" },
  { name: "Merriweather", family: "Merriweather", category: "Serif" },
  { name: "Nunito", family: "Nunito", category: "Sans-serif" },
];

const weights = [
  { value: 100, label: "Thin" },
  { value: 200, label: "Extra Light" },
  { value: 300, label: "Light" },
  { value: 400, label: "Normal" },
  { value: 500, label: "Medium" },
  { value: 600, label: "SemiBold" },
  { value: 700, label: "Bold" },
  { value: 800, label: "ExtraBold" },
];

type Props = {
  onSelect: (font: Omit<FontType, "type">) => void;
  title: string;
  noData?: boolean;
};

export default function SelectFont({ title, onSelect, noData }: Props) {
  const modalRef = useRef<any>(null);
  const [selectedFont, setSelectedFont] = useState(googleFonts[0]);
  const [fontWeight, setFontWeight] = useState(400);
  const getFontUrl = (family: string) => {
    return `https://fonts.googleapis.com/css2?family=${family.replace(
      " ",
      "+"
    )}:wght@100;200;300;400;500;600;700;800;900&display=swap`;
  };

  useEffect(() => {
    const link = document.createElement("link");
    link.href = getFontUrl(selectedFont.family);
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, [selectedFont]);

  const handleFontChange = (font: any) => {
    setSelectedFont(font);
  };

  return (
    <>
      {noData ? (
        <div className="flex justify-center items-center border border-dashed border-gray-300 rounded-xl p-5 h-[170px] bg-gray-50 ">
          <button
            type="button"
            className="px-6 py-2 rounded-lg text-gray-400"
            onClick={() => modalRef.current.setToggle(true)}
          >
            + {title}
          </button>
        </div>
      ) : (
        <Button
          type="button"
          className="text-blue-500 bg-blue-100 px-4 py-1 text-sm rounded-sm cursor-pointer"
          onClick={() => modalRef.current.setToggle(true)}
        >
          {title}
        </Button>
      )}

      <Modal title="Select Font" ref={modalRef} size="xl" className="p-5">
        <div className="p-4 bg-gray-100 mb-4 rounded-md">
          <h1
            className="text-xl"
            style={{ fontFamily: selectedFont.family, fontWeight: fontWeight }}
          >
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestiae
            dicta eligendi dolorum. Necessitatibus nihil delectus unde corporis
            vero!
          </h1>
        </div>
        <h1 className="text-md font-semibold text-gray-900 mb-4">
          Select Font
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {googleFonts.map((font) => (
            <button
              key={font.name}
              onClick={() => handleFontChange(font)}
              className={`p-2 rounded-lg border-2 transition-all duration-200 ${
                selectedFont.name === font.name
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              <div className="text-sm font-medium mb-1">{font.name}</div>
              <div className="text-xs text-gray-500">{font.category}</div>
            </button>
          ))}
        </div>
        <div>
          <h1 className="text-md font-semibold text-gray-900 my-4">Weights</h1>
          <div className="flex flex-wrap gap-4">
            {weights.map((w) => (
              <div key={w.value}>
                <Button
                  type="button"
                  className={`rounded-sm px-4 py-1 cursor-pointer text-sm ${[
                    w.value === fontWeight
                      ? "text-gray-100 bg-gray-700"
                      : "bg-gray-100 text-gray-700",
                  ].join(" ")}`}
                  onClick={() => setFontWeight(w.value)}
                >
                  {w.label} ({w.value})
                </Button>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-4">
          <Button
            type="button"
            className="border border-red-500 px-6 py-1 text-red-500  rounded-md cursor-pointer"
            onClick={() => modalRef.current.setToggle(false)}
          >
            Close
          </Button>
          <Button
            type="button"
            className="bg-blue-500 px-6 py-1 text-white rounded-md cursor-pointer"
            onClick={() => {
              onSelect({
                ...selectedFont,
                url: getFontUrl(selectedFont.family),
                name: selectedFont.name,
              });
              modalRef.current.setToggle(false);
            }}
          >
            Apply
          </Button>
        </div>
      </Modal>
    </>
  );
}