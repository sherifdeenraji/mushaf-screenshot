import React from "react";
import { Bold, Eraser } from "lucide-react";

interface FormattingToolbarProps {
  applyBold: () => void;
  applyHighlight: (color: string) => void;
  clearHighlights: () => void;
}

export const FormattingToolbar: React.FC<FormattingToolbarProps> = ({
  applyBold,
  applyHighlight,
  clearHighlights,
}) => {
  return (
    <div className="flex justify-center p-3 select-none z-40">
      <div className="bg-[#121315] border border-[#1e2023] rounded-full px-4 py-1.5 flex items-center gap-3.5 shadow-xl">
        <span className="text-[11px] font-bold text-muted-foreground mr-1">Select words →</span>
        
        {/* Bold Action */}
        <button
          onClick={applyBold}
          className="p-1 text-muted-foreground hover:text-white transition-colors cursor-pointer"
          title="Toggle Bold"
        >
          <Bold className="size-4.5" />
        </button>

        <div className="w-px h-4.5 bg-[#2a2b2f]" />

        {/* Highlight Swatches */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => applyHighlight("gold")}
            className="w-4 h-4 rounded-full bg-[rgba(212,168,67,0.7)] border border-yellow-600 hover:scale-115 transition-transform cursor-pointer"
            title="Gold Highlight"
          />
          <button
            onClick={() => applyHighlight("green")}
            className="w-4 h-4 rounded-full bg-[rgba(60,140,50,0.6)] border border-green-600 hover:scale-115 transition-transform cursor-pointer"
            title="Green Highlight"
          />
          <button
            onClick={() => applyHighlight("blue")}
            className="w-4 h-4 rounded-full bg-[rgba(40,100,190,0.55)] border border-blue-600 hover:scale-115 transition-transform cursor-pointer"
            title="Blue Highlight"
          />
          <button
            onClick={() => applyHighlight("rose")}
            className="w-4 h-4 rounded-full bg-[rgba(220,70,100,0.55)] border border-rose-600 hover:scale-115 transition-transform cursor-pointer"
            title="Rose Highlight"
          />
        </div>

        <div className="w-px h-4.5 bg-[#2a2b2f]" />

        {/* Eraser Action */}
        <button
          onClick={clearHighlights}
          className="p-1 text-muted-foreground hover:text-white transition-colors cursor-pointer"
          title="Clear Selection Formatting"
        >
          <Eraser className="size-4.5" />
        </button>
      </div>
    </div>
  );
};
