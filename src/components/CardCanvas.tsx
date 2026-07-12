import React, { useState, useLayoutEffect } from "react";
import { cn } from "@/lib/utils";

const SURAH_HEADER_CODES = [
  64581, 64582, 64583, 64586, 64587, 64590, 64591, 64593, 64594, 64595, 64597, 64598, 64600, 64602, 64603, 64604, 64605, 64606, 64609, 64610, 64612, 64337, 64338, 64340, 64341, 64343, 64344, 64346, 64347, 64349, 64350, 64352, 64353, 64355, 64356, 64358, 64359, 64361, 64362, 64364, 64365, 64367, 64368, 64370, 64371, 64373, 64374, 64376, 64377, 64379, 64380, 64382, 64383, 64385, 64386, 64388, 64389, 64391, 64392, 64394, 64395, 64397, 64398, 64400, 64401, 64403, 64404, 64406, 64407, 64409, 64410, 64412, 64413, 64415, 64416, 64418, 64419, 64421, 64422, 64424, 64425, 64427, 64428, 64430, 64431, 64433, 64434, 64436, 64437, 64439, 64440, 64442, 64443, 64445, 64446, 64448, 64449, 64467, 64468, 64470, 64471, 64473, 64474, 64476, 64477, 64479, 64480, 64482, 64483, 64485, 64486, 64488, 64489, 64491
];

interface Surah {
  surahName: string;
  surahNameArabic: string;
  surahNameArabicLong?: string;
  surahNameTranslation?: string;
  revelationPlace?: string;
  totalAyah: number;
}

interface WordItem {
  word: string;
  globalIndex: number;
}

interface VerseWordGroup {
  verseIndex: number;
  verseNum: number;
  words: WordItem[];
}

interface CardCanvasProps {
  cardRef: React.RefObject<HTMLDivElement | null>;
  scaleWrapRef: React.RefObject<HTMLDivElement | null>;
  zoom: number;
  selectedFmt: string;
  customWidth: number;
  customHeight: number;
  selectedTheme: string;
  selectedBorder: string;
  showBanner: boolean;
  headerStyle: string;
  arabicFont: string;
  arSize: number;
  arLineHeight: number;
  arAlign: string;
  translationFont: string;
  transSize: number;
  transAlign: string;
  showBasmala: boolean;
  showTranslit: boolean;
  showTranslation: boolean;
  showBrand: boolean;
  customBranding: string;
  customBgColor: string;
  customTextColor: string;
  backdropBlur: number;
  glassOverlayColor: string;
  glassOverlayOpacity: number;
  glassTextColor: string;
  customBorderColor: string;
  customBorderWidth: number;
  cornerOpacity: number;
  verses: any[];
  surahIndex: string;
  currentSurahObj: Surah | undefined;
  
  // Selection formatting states
  selectedWords: Set<number>;
  wordStyles: Record<number, { bold?: boolean; highlight?: string }>;
  handleWordClick: (globalIndex: number) => void;
  fromVerse: string;
  
  padding: number;
  borderRadius: number;

  setCustomWidth: (val: number) => void;
  setCustomHeight: (val: number) => void;
  heightMode: string;
}

export const CardCanvas: React.FC<CardCanvasProps> = ({
  cardRef,
  scaleWrapRef,
  zoom,
  selectedFmt,
  customWidth,
  customHeight,
  selectedTheme,
  selectedBorder,
  showBanner,
  headerStyle,
  arabicFont,
  arSize,
  arLineHeight,
  arAlign,
  translationFont,
  transSize,
  transAlign,
  showBasmala,
  showTranslit,
  showTranslation,
  showBrand,
  customBranding,
  customBgColor,
  customTextColor,
  backdropBlur,
  glassOverlayColor,
  glassOverlayOpacity,
  glassTextColor,
  customBorderColor,
  customBorderWidth,
  cornerOpacity,
  verses,
  surahIndex,
  currentSurahObj,
  
  selectedWords,
  wordStyles,
  handleWordClick,
  fromVerse,
  
  padding,
  borderRadius,
  setCustomWidth,
  setCustomHeight,
  heightMode,
}) => {
  const [autoFontScale, setAutoFontScale] = useState(1);

  useLayoutEffect(() => {
    if (heightMode !== "strict" || verses.length === 0) {
      setAutoFontScale(1);
      return;
    }

    const card = cardRef.current;
    if (!card) return;

    // Get strict height
    const cardHeight = card.offsetHeight;
    const content = card.querySelector("#cardContent") as HTMLDivElement | null;
    if (!content) return;

    // Temporarily reset transform scale to measure scrollHeight accurately
    content.style.transform = "none";

    const contentHeight = content.scrollHeight;
    const paddingTotal = padding * 2;
    const availableHeight = cardHeight - paddingTotal - 28; // 28px safe padding margin

    if (contentHeight > availableHeight) {
      const scale = Math.max(0.4, Number((availableHeight / contentHeight).toFixed(2)));
      setAutoFontScale(scale);
    } else {
      setAutoFontScale(1.0);
    }
  }, [verses, selectedFmt, customWidth, customHeight, padding, borderRadius, arSize, arLineHeight, transSize, heightMode]);

  // Drag-to-resize handler
  const handleResizeMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const startX = e.clientX;
    const startY = e.clientY;
    const startWidth = customWidth;
    const startHeight = customHeight;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = (moveEvent.clientX - startX) / zoom;
      const deltaY = (moveEvent.clientY - startY) / zoom;

      const newWidth = Math.max(280, Math.round(startWidth + deltaX));
      const newHeight = Math.max(200, Math.round(startHeight + deltaY));

      setCustomWidth(newWidth);
      setCustomHeight(newHeight);
    };

    const handleMouseUp = () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  // Medalion Arabic Digit Renderer
  const getArabicDigit = (num: number) => {
    const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";
    return String(num)
      .split("")
      .map((d) => ARABIC_DIGITS[parseInt(d)] || d)
      .join("");
  };

  // Build word list with global indices
  let globalWordCounter = 0;
  const verseWordGroups: VerseWordGroup[] = verses.map((v, vIdx) => {
    const arabicText = v.arabic1 || v.arabic2 || v.arabic || "";
    const words = arabicText.split(/\s+/).filter(Boolean);
    const mapped = words.map((w: string) => {
      const counter = globalWordCounter;
      globalWordCounter++;
      return { word: w, globalIndex: counter };
    });
    return {
      verseIndex: vIdx,
      verseNum: v.ayahNo || (parseInt(fromVerse) + vIdx),
      words: mapped,
    };
  });

  const getCardDimensions = () => {
    const isStrict = heightMode === "strict";
    if (selectedFmt === "1:1") {
      return { width: "460px", [isStrict ? "height" : "minHeight"]: "460px" };
    }
    if (selectedFmt === "4:5") {
      return { width: "460px", [isStrict ? "height" : "minHeight"]: "575px" };
    }
    if (selectedFmt === "9:16") {
      return { width: "400px", [isStrict ? "height" : "minHeight"]: "711px" };
    }
    if (selectedFmt === "16:9") {
      return { width: "560px", [isStrict ? "height" : "minHeight"]: "315px" };
    }
    return { width: `${customWidth}px`, [isStrict ? "height" : "minHeight"]: `${customHeight}px` };
  };

  const getCardStyles = () => {
    const dims = getCardDimensions();
    const style: React.CSSProperties = {
      ...dims,
      padding: `${padding}px`,
      borderRadius: `${borderRadius}px`,
      borderColor: selectedBorder === "tezhip" ? "transparent" : customBorderColor,
      borderWidth: selectedBorder === "none" || selectedBorder === "tezhip" ? "0px" : `${customBorderWidth}px`,
      overflow: heightMode === "strict" ? "hidden" : "visible",
      // For border color custom variables in index.css
      "--card-border-color": customBorderColor,
    } as any;

    if (selectedTheme === "custom-solid") {
      style.backgroundColor = customBgColor;
      style.color = customTextColor;
    } else if (selectedTheme === "custom-glass") {
      // Calculate Hex opacity
      const opacityHex = Math.round((glassOverlayOpacity / 100) * 255).toString(16).padStart(2, "0");
      const overlayColorWithAlpha = `${glassOverlayColor}${opacityHex}`;
      style.backgroundColor = overlayColorWithAlpha;
      style.backdropFilter = `blur(${backdropBlur}px)`;
      style.WebkitBackdropFilter = `blur(${backdropBlur}px)`;
      style.color = glassTextColor;
    }

    return style;
  };

  const getBorderClasses = () => {
    if (selectedBorder === "mushaf") return "border-mushaf";
    if (selectedBorder === "double") return "border-double";
    if (selectedBorder === "ornate") return "border-ornate";
    return "";
  };

  const CornerOrnament = ({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) => {
    const getTransform = () => {
      if (pos === "tr") return "scaleX(-1)";
      if (pos === "bl") return "scaleY(-1)";
      if (pos === "br") return "scale(-1, -1)";
      return "none";
    };
    const getPosClass = () => {
      if (pos === "tl") return "top-0 left-0";
      if (pos === "tr") return "top-0 right-0";
      if (pos === "bl") return "bottom-0 left-0";
      return "bottom-0 right-0";
    };

    if (selectedBorder === "tezhip") {
      return (
        <svg
          className={`absolute size-14 z-30 pointer-events-none ${getPosClass()}`}
          style={{
            transform: getTransform(),
            opacity: cornerOpacity,
          }}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Main Gold corner bracket */}
          <path d="M10 10 H90 V25 C60 25 25 60 25 90 H10 Z" fill="#d4a843" />
          {/* Inner blue accent inlay */}
          <path d="M16 16 H75 V21 C50 21 21 50 21 75 H16 Z" fill="#0f2a5c" />
          {/* Little floral gold detail */}
          <circle cx="34" cy="34" r="5" fill="#d4a843" />
          <circle cx="24" cy="24" r="3.5" fill="#ffffff" />
        </svg>
      );
    }

    return (
      <svg
        className={`absolute size-9.5 z-20 pointer-events-none ${getPosClass()}`}
        style={{
          transform: getTransform(),
          opacity: cornerOpacity,
          color: selectedTheme === "custom-solid" ? customTextColor : selectedTheme === "custom-glass" ? glassTextColor : "currentColor"
        }}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M2 38V5Q2 2 5 2H38" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M7 38V10Q7 7 10 7H38" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" opacity="0.6" />
        <circle cx="5" cy="5" r="2.5" fill="currentColor" opacity="0.7" />
        <circle cx="5" cy="5" r="1" fill="currentColor" />
      </svg>
    );
  };

  const themeClass = THEMES.find((th) => th.id === selectedTheme)?.class || "";
  const borderClass = getBorderClasses();

  return (
    <div className="flex-1 overflow-auto flex flex-col items-center justify-start p-10 pt-4">
      <p className="text-[11px] text-muted-foreground mb-4 opacity-75">
        Click Arabic words to select them, then apply formatting using the toolbar above.
      </p>

      <div
        ref={scaleWrapRef}
        className="transition-transform duration-100 ease-out shrink-0"
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: "top center",
        }}
      >
        {/* The Actual Ayah Card to Export */}
        <div
          ref={cardRef}
          id="theCard"
          className={cn(
            "relative select-none shadow-2xl transition-all duration-300",
            themeClass,
            borderClass
          )}
          style={getCardStyles()}
        >
          {/* Nested Tezhip Border Layers */}
          {selectedBorder === "tezhip" && (
            <>
              {/* Outer Gold Line */}
              <div 
                className="absolute inset-2.5 z-20 pointer-events-none border-[2.5px] border-[#d4a843]" 
                style={{ opacity: cornerOpacity }} 
              />
              {/* Middle Royal Blue Illumination Band */}
              <div 
                className="absolute inset-[13px] z-20 pointer-events-none border-[7.5px] border-[#0f2a5c]" 
                style={{ opacity: cornerOpacity }} 
              />
              {/* Inner Gold Line */}
              <div 
                className="absolute inset-[20.5px] z-20 pointer-events-none border-[1.2px] border-[#d4a843]" 
                style={{ opacity: cornerOpacity }} 
              />
            </>
          )}

          {/* Corner Ornaments */}
          {selectedBorder !== "none" && (
            <>
              <CornerOrnament pos="tl" />
              <CornerOrnament pos="tr" />
              <CornerOrnament pos="bl" />
              <CornerOrnament pos="br" />
            </>
          )}

          {/* Inner Layout */}
          <div 
            id="cardContent"
            className="relative z-10 flex flex-col items-center w-full"
            style={{
              transform: autoFontScale < 1 ? `scale(${autoFontScale})` : "none",
              transformOrigin: "center center",
            }}
          >
            {/* Surah Banner Header */}
            {showBanner && currentSurahObj && (
              <div className="w-full relative flex items-center justify-center mb-4 text-current">
                {headerStyle === "mushaf-svg" && (
                  <>
                    <svg viewBox="0 0 440 64" fill="none" className="w-full h-auto text-current" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <rect x="1" y="1" width="438" height="62" rx="8" stroke="currentColor" strokeWidth="1.2" opacity=".35" />
                      <rect x="5" y="5" width="430" height="54" rx="5" stroke="currentColor" strokeWidth=".6" opacity=".18" />
                      <g opacity=".4">
                        <path d="M18 32 C24 20 36 20 38 32 C40 44 28 44 30 32" stroke="currentColor" strokeWidth=".8" fill="none" />
                        <circle cx="28" cy="32" r="3" fill="currentColor" opacity=".5" />
                        <path d="M12 32 H16 M40 32 H50" stroke="currentColor" strokeWidth=".6" opacity=".5" />
                        <path d="M20 20 L16 16 M20 44 L16 48" stroke="currentColor" strokeWidth=".5" opacity=".35" />
                      </g>
                      <g opacity=".4" transform="translate(440,0) scale(-1,1)">
                        <path d="M18 32 C24 20 36 20 38 32 C40 44 28 44 30 32" stroke="currentColor" strokeWidth=".8" fill="none" />
                        <circle cx="28" cy="32" r="3" fill="currentColor" opacity=".5" />
                        <path d="M12 32 H16 M40 32 H50" stroke="currentColor" strokeWidth=".6" opacity=".5" />
                        <path d="M20 20 L16 16 M20 44 L16 48" stroke="currentColor" strokeWidth=".5" opacity=".35" />
                      </g>
                      <line x1="55" y1="10" x2="385" y2="10" stroke="currentColor" strokeWidth=".4" opacity=".2" />
                      <line x1="55" y1="54" x2="385" y2="54" stroke="currentColor" strokeWidth=".4" opacity=".2" />
                      <g opacity=".25">
                        <polygon points="220,8 223,11 220,14 217,11" fill="currentColor" />
                        <polygon points="200,8 203,11 200,14 197,11" fill="currentColor" />
                        <polygon points="240,8 243,11 240,14 237,11" fill="currentColor" />
                      </g>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5 pointer-events-none text-current">
                      <div className="font-bold text-[17px] leading-none" style={{ fontFamily: arabicFont }}>
                        {currentSurahObj.surahNameArabicLong || currentSurahObj.surahNameArabic || ""}
                      </div>
                      <div className="font-serif text-[10px] tracking-wider opacity-65 leading-none mt-1">
                        {currentSurahObj.surahName} · {currentSurahObj.surahNameTranslation || ""} · {currentSurahObj.revelationPlace || ""} · {currentSurahObj.totalAyah} verses
                      </div>
                    </div>
                  </>
                )}

                {headerStyle === "surah-name-v2" && (
                  <div className="flex flex-col items-center justify-center my-1 w-full text-current select-none">
                    <div className="flex items-center justify-center gap-3 w-full opacity-45 mb-1">
                      <div className="flex-1 h-[0.5px] bg-current" />
                      <span className="text-[7px]">◆</span>
                      <div className="flex-1 h-[0.5px] bg-current" />
                    </div>
                    <div
                      className="text-[40px] leading-none text-center py-2"
                      style={{ fontFamily: "'Surah Name V2'" }}
                    >
                      {String.fromCharCode(57344 + parseInt(surahIndex))}
                    </div>
                    <div className="flex items-center justify-center gap-3 w-full opacity-45 mt-1">
                      <div className="flex-1 h-[0.5px] bg-current" />
                      <span className="text-[7px]">◆</span>
                      <div className="flex-1 h-[0.5px] bg-current" />
                    </div>
                    <div className="font-serif text-[10px] tracking-wider opacity-65 mt-2">
                      {currentSurahObj.surahName} · {currentSurahObj.surahNameTranslation || ""} · {currentSurahObj.totalAyah} verses
                    </div>
                  </div>
                )}

                {headerStyle === "surah-header" && (
                  <div className="flex flex-col items-center justify-center w-full text-current select-none my-1">
                    <div
                      className="text-[120px] leading-none text-center"
                      style={{ fontFamily: "'Surah Header'" }}
                    >
                      {SURAH_HEADER_CODES[parseInt(surahIndex) - 1]
                        ? String.fromCharCode(SURAH_HEADER_CODES[parseInt(surahIndex) - 1])
                        : ""}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Basmala */}
            {showBasmala && (
              <div
                className="text-center text-xl mb-4 opacity-90 w-full"
                style={{ fontFamily: arabicFont }}
              >
                بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </div>
            )}

            {/* Top Ornamental Divider */}
            {verses.length > 0 && (
              <div className="flex items-center justify-center gap-1.5 mb-2.5 opacity-40 text-xs w-full">
                <div className="flex-1 h-[0.5px] bg-current opacity-40" />
                <span>✦</span><span className="text-[7px] opacity-65">◆</span><span>❧</span><span className="text-[7px] opacity-65">◆</span><span>✦</span>
                <div className="flex-1 h-[0.5px] bg-current opacity-40" />
              </div>
            )}

            {/* Arabic Quran Text */}
            <div
              className="w-full leading-relaxed text-right flex flex-wrap gap-x-2 gap-y-3 justify-start py-1.5 select-text font-arabic"
              dir="rtl"
              style={{
                fontSize: `${arSize}px`,
                lineHeight: arLineHeight,
                justifyContent: arAlign === "justify" ? "space-between" : arAlign === "center" ? "center" : "flex-start",
                fontFamily: arabicFont,
              }}
            >
              {verseWordGroups.map((group) => (
                <React.Fragment key={group.verseIndex}>
                  {group.words.map((w) => {
                    const isSelected = selectedWords.has(w.globalIndex);
                    const style = wordStyles[w.globalIndex] || {};
                    
                    let styleClass = "";
                    if (style.bold) styleClass += " font-bold";
                    if (style.highlight) styleClass += ` highlight-${style.highlight}`;
                    if (isSelected) styleClass += " bg-gold/25 ring-2 ring-gold/45 rounded px-1.5 -mx-1.5";

                    return (
                      <span
                        key={w.globalIndex}
                        onClick={() => handleWordClick(w.globalIndex)}
                        className={cn(
                          "cursor-pointer select-text transition-all duration-150 rounded px-1 -mx-1 hover:bg-gold/15",
                          styleClass
                        )}
                      >
                        {w.word}
                      </span>
                    );
                  })}
                  {/* Verse Number Medallion */}
                  <span className="inline-flex items-center justify-center text-xs border border-current/35 rounded-full w-5 h-5 mx-1 opacity-60 font-serif select-none">
                    {getArabicDigit(group.verseNum)}
                  </span>
                </React.Fragment>
              ))}
            </div>

            {/* Middle Divider */}
            {verses.length > 0 && (
              <div className="flex items-center justify-center gap-1.5 my-2.5 opacity-40 text-xs w-full">
                <div className="flex-1 h-[0.5px] bg-current opacity-40" />
                <span>✦</span><span className="text-[7px] opacity-65">◆</span><span>❧</span><span className="text-[7px] opacity-65">◆</span><span>✦</span>
                <div className="flex-1 h-[0.5px] bg-current opacity-40" />
              </div>
            )}

            {/* Transliteration Display */}
            {showTranslit && (
              <div className="w-full text-center text-[12.5px] opacity-55 italic my-1 font-serif">
                [Transliteration text is currently unavailable in this API]
              </div>
            )}

            {/* Translation Display */}
            {showTranslation && verses.length > 0 && (
              <div
                className="w-full mt-2.5 opacity-75 leading-relaxed text-center"
                style={{
                  fontFamily: translationFont,
                  fontSize: `${transSize}px`,
                  textAlign: transAlign as any,
                }}
              >
                {verses.map((v) => v.english || v.translation || "").filter(Boolean).join(" ")}
              </div>
            )}

            {/* Bottom Reference */}
            {verses.length > 0 && (
              <div className="flex items-center justify-center gap-1.5 mt-4 opacity-40 text-[11px] font-serif">
                <span>◆</span>
                <span>
                  {verses[0].surahName} · {verses[0].surahNo}:
                  {verses.length === 1
                    ? verses[0].ayahNo
                    : `${verses[0].ayahNo}-${verses[verses.length - 1].ayahNo}`}
                </span>
                <span>◆</span>
              </div>
            )}
          </div>

          {/* Branding Footer */}
          {showBrand && (
            <div className="text-center text-[9px] tracking-widest uppercase opacity-35 font-serif mt-6 z-10 w-full">
              {customBranding || "SHARE AYAH"}
            </div>
          )}

          {/* Draggable Resize Handle (Only for Custom format) */}
          {selectedFmt === "custom" && (
            <div
              className="absolute bottom-1 right-1 w-4.5 h-4.5 cursor-se-resize flex items-end justify-end p-0.5 z-40 select-none hover:text-gold active:text-gold text-muted-foreground opacity-55 hover:opacity-100 transition-opacity"
              onMouseDown={handleResizeMouseDown}
              title="Drag to resize card"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 0 L0 10 M10 4 L4 10 M10 8 L8 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Constant copy of THEMES lists for fallback
const THEMES = [
  { id: "parchment", name: "Parchment", bg: "#F5EDD6", text: "#18100A", class: "t-parchment" },
  { id: "midnight", name: "Midnight", bg: "#080C18", text: "#EDE5D0", class: "t-midnight" },
  { id: "ivory", name: "Ivory", bg: "#FAF7EF", text: "#20140A", class: "t-ivory" },
  { id: "forest", name: "Forest", bg: "#171F15", text: "#E2EBD8", class: "t-forest" },
  { id: "obsidian", name: "Obsidian", bg: "#0D0D0F", text: "#D6D0C4", class: "t-obsidian" },
  { id: "rose", name: "Rose Night", bg: "#22101A", text: "#F0DDE2", class: "t-rose" },
  { id: "slate", name: "Slate Blue", bg: "#141825", text: "#D8E0EE", class: "t-slate" },
  { id: "sand", name: "Warm Sand", bg: "#E8D9B8", text: "#1C1200", class: "t-sand" },
  { id: "sage", name: "Sage", bg: "#1C2419", text: "#DCE8D0", class: "t-sage" },
  { id: "cream", name: "Pure Cream", bg: "#FFFDF5", text: "#1A1000", class: "t-cream" },
  { id: "royal-gold", name: "Royal Blue & Gold", bg: "#09122c", text: "#ede5d0", class: "t-royal-gold" },
  { id: "emerald-gold", name: "Emerald & Gold", bg: "#092215", text: "#ede5d0", class: "t-emerald-gold" },
  { id: "custom-solid", name: "Custom Solid", bg: "#ffffff", text: "#000000", class: "" },
  { id: "custom-glass", name: "Glassmorphic", bg: "rgba(255, 255, 255, 0.08)", text: "#ffffff", class: "" }
];
