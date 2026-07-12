import { useState, useEffect, useRef } from "react";
import { PanelLeftOpen, PanelRightOpen, Menu, SlidersHorizontal, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import html2canvas from "html2canvas";
import { cn } from "@/lib/utils";

// Import Modular Components
import { LeftPanel } from "./components/LeftPanel";
import { RightPanel } from "./components/RightPanel";
import { FormattingToolbar } from "./components/FormattingToolbar";
import { CardCanvas } from "./components/CardCanvas";

// Preset Constants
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

const BORDERS = [
  { id: "none", name: "No Border", class: "" },
  { id: "mushaf", name: "Mushaf Double-line", class: "border-mushaf" },
  { id: "double", name: "Double Line Thin", class: "border-double-frame" },
  { id: "ornate", name: "Ornate Corners", class: "border-ornate-frame" },
  { id: "tezhip", name: "Tezhip (Illuminated)", class: "border-tezhip" }
];

// Helper to load initial states from local storage
const getInitialState = (key: string, defaultValue: any) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    return defaultValue;
  }
};

export default function App() {
  // DOM refs
  const cardRef = useRef<HTMLDivElement>(null);
  const scaleWrapRef = useRef<HTMLDivElement>(null);

  // Layout & UI State
  const [leftCollapsed, setLeftCollapsed] = useState(() => getInitialState("leftCollapsed", false));
  const [rightCollapsed, setRightCollapsed] = useState(() => getInitialState("rightCollapsed", false));
  const [exporting, setExporting] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [headerStyle, setHeaderStyle] = useState<string>(() => getInitialState("headerStyle", "mushaf-svg"));

  // Quran Source State
  const [surahs, setSurahs] = useState<any[]>([]);
  const [surahIndex, setSurahIndex] = useState<string>(() => getInitialState("surahIndex", "1"));
  const [fromVerse, setFromVerse] = useState<string>(() => getInitialState("fromVerse", "1"));
  const [toVerse, setToVerse] = useState<string>(() => getInitialState("toVerse", "5"));
  const [loading, setLoading] = useState(false);
  const [verses, setVerses] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Card Design Settings State
  const [selectedTheme, setSelectedTheme] = useState<string>(() => getInitialState("selectedTheme", "parchment"));
  const [selectedBorder, setSelectedBorder] = useState<string>(() => getInitialState("selectedBorder", "mushaf"));
  const [selectedFmt, setSelectedFmt] = useState<string>(() => {
    const saved = getInitialState("selectedFmt", "1:1");
    if (saved === "square") return "1:1";
    if (saved === "portrait") return "4:5";
    if (saved === "story") return "9:16";
    if (saved === "wide") return "16:9";
    return saved;
  });
  const [customWidth, setCustomWidth] = useState<number>(() => getInitialState("customWidth", 500));
  const [customHeight, setCustomHeight] = useState<number>(() => getInitialState("customHeight", 500));
  const [zoom, setZoom] = useState<number>(() => getInitialState("zoom", 0.9));
  const [padding, setPadding] = useState<number>(() => getInitialState("padding", 28));
  const [borderRadius, setBorderRadius] = useState<number>(() => getInitialState("borderRadius", 8));
  const [heightMode, setHeightMode] = useState<string>(() => getInitialState("heightMode", "auto"));

  // Card Component Visibility
  const [showBasmala, setShowBasmala] = useState<boolean>(() => getInitialState("showBasmala", true));
  const [showTranslit, setShowTranslit] = useState<boolean>(() => getInitialState("showTranslit", false));
  const [showTranslation, setShowTranslation] = useState<boolean>(() => getInitialState("showTranslation", true));
  const [showBrand, setShowBrand] = useState<boolean>(() => getInitialState("showBrand", true));
  const [showBanner, setShowBanner] = useState<boolean>(() => getInitialState("showBanner", true));

  // Typography Options State
  const [arSize, setArSize] = useState<number>(() => getInitialState("arSize", 26));
  const [arLineHeight, setArLineHeight] = useState<number>(() => getInitialState("arLineHeight", 2.2));
  const [arAlign, setArAlign] = useState<string>(() => getInitialState("arAlign", "center"));
  const [transSize, setTransSize] = useState<number>(() => getInitialState("transSize", 13.5));
  const [transAlign, setTransAlign] = useState<string>(() => getInitialState("transAlign", "center"));
  const [arabicFont, setArabicFont] = useState<string>(() => getInitialState("arabicFont", "'Amiri Quran','Amiri',serif"));
  const [translationFont, setTranslationFont] = useState<string>(() => getInitialState("translationFont", "'Crimson Text',serif"));

  // Custom Colors States
  const [customBgColor, setCustomBgColor] = useState<string>(() => getInitialState("customBgColor", "#F5EDD6"));
  const [customTextColor, setCustomTextColor] = useState<string>(() => getInitialState("customTextColor", "#18100A"));
  
  // Custom Glassmorphic States
  const [backdropBlur, setBackdropBlur] = useState<number>(() => getInitialState("backdropBlur", 8));
  const [glassOverlayColor, setGlassOverlayColor] = useState<string>(() => getInitialState("glassOverlayColor", "#000000"));
  const [glassOverlayOpacity, setGlassOverlayOpacity] = useState<number>(() => getInitialState("glassOverlayOpacity", 30));
  const [glassTextColor, setGlassTextColor] = useState<string>(() => getInitialState("glassTextColor", "#ffffff"));

  // Custom Borders States
  const [customBorderColor, setCustomBorderColor] = useState<string>(() => getInitialState("customBorderColor", "#d4a843"));
  const [customBorderWidth, setCustomBorderWidth] = useState<number>(() => getInitialState("customBorderWidth", 1));
  const [cornerOpacity, setCornerOpacity] = useState<number>(() => getInitialState("cornerOpacity", 0.38));

  // Custom Branding States
  const [customBranding, setCustomBranding] = useState<string>(() => getInitialState("customBranding", ""));

  // Workspace UI Theme State
  const [workspaceTheme, setWorkspaceTheme] = useState<string>(() => getInitialState("workspaceTheme", "theme-ui-dark"));

  // Word selection highlighting states
  const [selectedWords, setSelectedWords] = useState<Set<number>>(() => new Set());
  const [wordStyles, setWordStyles] = useState<Record<number, { bold?: boolean; highlight?: string }>>(() => getInitialState("wordStyles", {}));

  // Check responsive screen width on load
  useEffect(() => {
    const checkResponsive = () => {
      const isMobile = window.innerWidth < 1024;
      if (isMobile) {
        setLeftCollapsed(true);
        setRightCollapsed(true);
      }
    };
    checkResponsive();
  }, []);

  // Persistence Effects
  useEffect(() => {
    localStorage.setItem("leftCollapsed", JSON.stringify(leftCollapsed));
    localStorage.setItem("rightCollapsed", JSON.stringify(rightCollapsed));
    localStorage.setItem("surahIndex", JSON.stringify(surahIndex));
    localStorage.setItem("fromVerse", JSON.stringify(fromVerse));
    localStorage.setItem("toVerse", JSON.stringify(toVerse));
    localStorage.setItem("selectedTheme", JSON.stringify(selectedTheme));
    localStorage.setItem("selectedBorder", JSON.stringify(selectedBorder));
    localStorage.setItem("selectedFmt", JSON.stringify(selectedFmt));
    localStorage.setItem("customWidth", JSON.stringify(customWidth));
    localStorage.setItem("customHeight", JSON.stringify(customHeight));
    localStorage.setItem("zoom", JSON.stringify(zoom));
    localStorage.setItem("padding", JSON.stringify(padding));
    localStorage.setItem("borderRadius", JSON.stringify(borderRadius));
    localStorage.setItem("showBasmala", JSON.stringify(showBasmala));
    localStorage.setItem("showTranslit", JSON.stringify(showTranslit));
    localStorage.setItem("showTranslation", JSON.stringify(showTranslation));
    localStorage.setItem("showBrand", JSON.stringify(showBrand));
    localStorage.setItem("showBanner", JSON.stringify(showBanner));
    localStorage.setItem("arSize", JSON.stringify(arSize));
    localStorage.setItem("arLineHeight", JSON.stringify(arLineHeight));
    localStorage.setItem("arAlign", JSON.stringify(arAlign));
    localStorage.setItem("transSize", JSON.stringify(transSize));
    localStorage.setItem("transAlign", JSON.stringify(transAlign));
    localStorage.setItem("arabicFont", JSON.stringify(arabicFont));
    localStorage.setItem("translationFont", JSON.stringify(translationFont));
    localStorage.setItem("customBgColor", JSON.stringify(customBgColor));
    localStorage.setItem("customTextColor", JSON.stringify(customTextColor));
    localStorage.setItem("backdropBlur", JSON.stringify(backdropBlur));
    localStorage.setItem("glassOverlayColor", JSON.stringify(glassOverlayColor));
    localStorage.setItem("glassOverlayOpacity", JSON.stringify(glassOverlayOpacity));
    localStorage.setItem("glassTextColor", JSON.stringify(glassTextColor));
    localStorage.setItem("customBorderColor", JSON.stringify(customBorderColor));
    localStorage.setItem("customBorderWidth", JSON.stringify(customBorderWidth));
    localStorage.setItem("cornerOpacity", JSON.stringify(cornerOpacity));
    localStorage.setItem("customBranding", JSON.stringify(customBranding));
    localStorage.setItem("wordStyles", JSON.stringify(wordStyles));
    localStorage.setItem("headerStyle", JSON.stringify(headerStyle));
    localStorage.setItem("workspaceTheme", JSON.stringify(workspaceTheme));
    localStorage.setItem("heightMode", JSON.stringify(heightMode));
  }, [
    leftCollapsed, rightCollapsed, surahIndex, fromVerse, toVerse, selectedTheme,
    selectedBorder, selectedFmt, customWidth, customHeight, zoom, padding,
    borderRadius, showBasmala, showTranslit, showTranslation, showBrand,
    showBanner, arSize, arLineHeight, arAlign, transSize, transAlign,
    arabicFont, translationFont, customBgColor, customTextColor, backdropBlur,
    glassOverlayColor, glassOverlayOpacity, glassTextColor, customBorderColor,
    customBorderWidth, cornerOpacity, customBranding, wordStyles, headerStyle,
    workspaceTheme, heightMode
  ]);

  // Load Surahs list on startup
  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        const res = await fetch("https://quranapi.pages.dev/api/surah.json");
        if (!res.ok) throw new Error("Failed to load surah list");
        const data = await res.json();
        setSurahs(data);
      } catch (err: any) {
        console.error(err);
        setError("Error loading surah list. Please check your internet connection.");
      }
    };
    fetchSurahs();
  }, []);

  // Whenever surahIndex loads or is fetched, fetch initial verses
  useEffect(() => {
    if (surahs.length > 0) {
      loadVerses();
    }
  }, [surahs, surahIndex]);

  // Update To / From verse restrictions
  const currentSurahObj = surahs[parseInt(surahIndex) - 1];
  const maxVerses = currentSurahObj ? currentSurahObj.totalAyah : 7;

  const handleSurahChange = (val: string) => {
    setSurahIndex(val);
    setFromVerse("1");
    setToVerse(Math.min(5, surahs[parseInt(val) - 1]?.totalAyah || 5).toString());
    setWordStyles({});
    setSelectedWords(new Set());
  };

  const handleFromVerseChange = (val: string) => {
    setFromVerse(val);
    if (parseInt(toVerse) < parseInt(val)) {
      setToVerse(val);
    }
  };

  const handleToVerseChange = (val: string) => {
    setToVerse(val);
    if (parseInt(fromVerse) > parseInt(val)) {
      setFromVerse(val);
    }
  };

  // Fetch verses
  const loadVerses = async () => {
    setLoading(true);
    setError(null);
    const sIdx = parseInt(surahIndex);
    const fromNum = parseInt(fromVerse);
    const toNum = parseInt(toVerse);

    try {
      const fetches = [];
      for (let v = fromNum; v <= toNum; v++) {
        fetches.push(
          fetch(`https://quranapi.pages.dev/api/${sIdx}/${v}.json`).then((r) => {
            if (!r.ok) throw new Error();
            return r.json();
          })
        );
      }
      const data = await Promise.all(fetches);
      setVerses(data);
      setSelectedWords(new Set());
    } catch (err) {
      console.error(err);
      setError("Failed to fetch verses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Word selection handlers
  const handleWordClick = (globalIndex: number) => {
    const next = new Set(selectedWords);
    if (next.has(globalIndex)) {
      next.delete(globalIndex);
    } else {
      next.add(globalIndex);
    }
    setSelectedWords(next);
  };

  const applyBold = () => {
    const nextStyles = { ...wordStyles };
    selectedWords.forEach((idx) => {
      const curr = nextStyles[idx] || {};
      nextStyles[idx] = { ...curr, bold: !curr.bold };
    });
    setWordStyles(nextStyles);
    setSelectedWords(new Set());
  };

  const applyHighlight = (hlColor: string) => {
    const nextStyles = { ...wordStyles };
    selectedWords.forEach((idx) => {
      const curr = nextStyles[idx] || {};
      nextStyles[idx] = { ...curr, highlight: hlColor === "none" ? undefined : hlColor };
    });
    setWordStyles(nextStyles);
    setSelectedWords(new Set());
  };

  const clearHighlights = () => {
    setWordStyles({});
    setSelectedWords(new Set());
  };

  // Capture Card for Export
  const captureCard = async () => {
    const scaleWrap = scaleWrapRef.current;
    const card = cardRef.current;
    if (!scaleWrap || !card) return null;

    // Reset scale temporarily for high quality capture
    const prevTransform = scaleWrap.style.transform;
    const prevMargin = scaleWrap.style.marginBottom;

    setSelectedWords(new Set());
    scaleWrap.style.transform = "none";
    scaleWrap.style.marginBottom = "0";

    try {
      const canvas = await html2canvas(card, {
        scale: 3, // upscale for high resolution sharpness
        useCORS: true,
        backgroundColor: null,
      });
      scaleWrap.style.transform = prevTransform;
      scaleWrap.style.marginBottom = prevMargin;
      return canvas;
    } catch (err) {
      console.error(err);
      scaleWrap.style.transform = prevTransform;
      scaleWrap.style.marginBottom = prevMargin;
      return null;
    }
  };

  const exportCardAsPng = async () => {
    setExporting(true);
    const canvas = await captureCard();
    if (canvas) {
      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `share-ayah-${surahIndex}-${fromVerse}.png`;
      link.href = url;
      link.click();
    } else {
      alert("Failed to render card. Try reloading.");
    }
    setExporting(false);
  };

  const copyCardToClipboard = async () => {
    setExporting(true);
    try {
      const canvas = await captureCard();
      if (!canvas) throw new Error();

      canvas.toBlob(async (blob) => {
        if (!blob) return;
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": blob })
        ]);
        setCopyFeedback(true);
        setTimeout(() => setCopyFeedback(false), 2000);
      });
    } catch (err) {
      alert("Clipboard copy failed. Your browser might not support clipboard image writes.");
    } finally {
      setExporting(false);
    }
  };

  // Auto-update scale wrap height calculation to avoid whitespace gap
  useEffect(() => {
    const scaleWrap = scaleWrapRef.current;
    const card = cardRef.current;
    if (!scaleWrap || !card) return;

    const updateMargin = () => {
      const cardHeight = card.offsetHeight;
      scaleWrap.style.marginBottom = `-${Math.round(cardHeight * (1 - zoom))}px`;
    };

    updateMargin();
    const observer = new ResizeObserver(updateMargin);
    observer.observe(card);
    return () => observer.disconnect();
  }, [zoom, verses, padding, borderRadius, selectedFmt, customWidth, customHeight]);

  return (
    <div className={cn("flex h-screen w-screen overflow-hidden select-none", workspaceTheme)}>
      {/* Mobile Drawer Backdrops */}
      {!leftCollapsed && (
        <div 
          className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-xs transition-opacity duration-300 animate-in fade-in"
          onClick={() => setLeftCollapsed(true)}
        />
      )}
      {!rightCollapsed && (
        <div 
          className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-xs transition-opacity duration-300 animate-in fade-in"
          onClick={() => setRightCollapsed(true)}
        />
      )}

      {/* ══════════════ LEFT COLUMN: SOURCES ══════════════ */}
      <LeftPanel
        leftCollapsed={leftCollapsed}
        setLeftCollapsed={setLeftCollapsed}
        surahs={surahs}
        surahIndex={surahIndex}
        handleSurahChange={handleSurahChange}
        fromVerse={fromVerse}
        handleFromVerseChange={handleFromVerseChange}
        toVerse={toVerse}
        handleToVerseChange={handleToVerseChange}
        maxVerses={maxVerses}
        loading={loading}
        loadVerses={loadVerses}
        error={error}
        currentSurahObj={currentSurahObj}
        showBanner={showBanner}
        setShowBanner={setShowBanner}
        showBasmala={showBasmala}
        setShowBasmala={setShowBasmala}
        showTranslit={showTranslit}
        setShowTranslit={setShowTranslit}
        showTranslation={showTranslation}
        setShowTranslation={setShowTranslation}
        showBrand={showBrand}
        setShowBrand={setShowBrand}
        customBranding={customBranding}
        setCustomBranding={setCustomBranding}
        verses={verses}
      />

      {/* ══════════════ CENTER COLUMN: PREVIEW CANVAS ══════════════ */}
      <main className="flex-1 flex flex-col h-full overflow-hidden checkerboard relative">
        {/* Top Bar Header */}
        <div className="h-14 border-b border-[#1e2023] bg-[#121315]/80 backdrop-blur-md flex items-center justify-between px-4 z-30 shrink-0">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon-sm"
              className="hover:bg-[#1e2023] text-muted-foreground hover:text-foreground cursor-pointer lg:hidden"
              onClick={() => setLeftCollapsed(false)}
              title="Open Left Panel"
            >
              <Menu className="size-4" />
            </Button>
            {leftCollapsed && (
              <Button
                variant="ghost"
                size="icon-sm"
                className="hover:bg-[#1e2023] text-muted-foreground hover:text-foreground cursor-pointer hidden lg:flex"
                onClick={() => setLeftCollapsed(false)}
                title="Expand Left Panel"
              >
                <PanelLeftOpen className="size-4" />
              </Button>
            )}
            <span className="font-bold text-xs uppercase tracking-wider text-[#d4a843] font-sans flex items-center gap-2 select-none">
              <BookOpen className="size-4 text-[#d4a843]" /> Share Ayah
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Workspace Theme Selector */}
            <div className="flex items-center gap-1.5">
              <label className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider hidden sm:inline">Theme</label>
              <Select value={workspaceTheme} onValueChange={(val) => val && setWorkspaceTheme(val)}>
                <SelectTrigger className="w-28 sm:w-32 bg-[#18191b] border-[#2c2e33] text-[11px] font-medium h-7.5 cursor-pointer rounded">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#18191b] border-[#2c2e33] text-foreground text-xs">
                  <SelectItem value="theme-ui-dark" className="cursor-pointer">Workspace Dark</SelectItem>
                  <SelectItem value="theme-ui-light" className="cursor-pointer">Workspace Light</SelectItem>
                  <SelectItem value="theme-ui-sepia" className="cursor-pointer">Warm Sepia</SelectItem>
                  <SelectItem value="theme-ui-emerald" className="cursor-pointer">Emerald Velvet</SelectItem>
                  <SelectItem value="theme-ui-midnight" className="cursor-pointer">Midnight Royal</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {rightCollapsed && (
              <Button
                variant="ghost"
                size="icon-sm"
                className="hover:bg-[#1e2023] text-muted-foreground hover:text-foreground cursor-pointer hidden lg:flex"
                onClick={() => setRightCollapsed(false)}
                title="Expand Right Panel"
              >
                <PanelRightOpen className="size-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon-sm"
              className="hover:bg-[#1e2023] text-muted-foreground hover:text-foreground cursor-pointer lg:hidden"
              onClick={() => setRightCollapsed(false)}
              title="Open Right Panel"
            >
              <SlidersHorizontal className="size-4" />
            </Button>
          </div>
        </div>

        {/* Floating Selection Toolbar */}
        <FormattingToolbar
          applyBold={applyBold}
          applyHighlight={applyHighlight}
          clearHighlights={clearHighlights}
        />

        {/* Canvas Display */}
        <CardCanvas
          cardRef={cardRef}
          scaleWrapRef={scaleWrapRef}
          zoom={zoom}
          selectedFmt={selectedFmt}
          customWidth={customWidth}
          customHeight={customHeight}
          selectedTheme={selectedTheme}
          selectedBorder={selectedBorder}
          showBanner={showBanner}
          headerStyle={headerStyle}
          arabicFont={arabicFont}
          arSize={arSize}
          arLineHeight={arLineHeight}
          arAlign={arAlign}
          translationFont={translationFont}
          transSize={transSize}
          transAlign={transAlign}
          showBasmala={showBasmala}
          showTranslit={showTranslit}
          showTranslation={showTranslation}
          showBrand={showBrand}
          customBranding={customBranding}
          customBgColor={customBgColor}
          customTextColor={customTextColor}
          backdropBlur={backdropBlur}
          glassOverlayColor={glassOverlayColor}
          glassOverlayOpacity={glassOverlayOpacity}
          glassTextColor={glassTextColor}
          customBorderColor={customBorderColor}
          customBorderWidth={customBorderWidth}
          cornerOpacity={cornerOpacity}
          verses={verses}
          surahIndex={surahIndex}
          currentSurahObj={currentSurahObj}
          
          selectedWords={selectedWords}
          wordStyles={wordStyles}
          handleWordClick={handleWordClick}
          fromVerse={fromVerse}
          
          padding={padding}
          borderRadius={borderRadius}
          setCustomWidth={setCustomWidth}
          setCustomHeight={setCustomHeight}
          heightMode={heightMode}
        />
      </main>

      {/* ══════════════ RIGHT COLUMN: STYLE INSPECTOR ══════════════ */}
      <RightPanel
        rightCollapsed={rightCollapsed}
        setRightCollapsed={setRightCollapsed}
        exporting={exporting}
        copyFeedback={copyFeedback}
        copyCardToClipboard={copyCardToClipboard}
        exportCardAsPng={exportCardAsPng}
        zoom={zoom}
        setZoom={setZoom}
        customWidth={customWidth}
        setCustomWidth={setCustomWidth}
        customHeight={customHeight}
        setCustomHeight={setCustomHeight}
        padding={padding}
        setPadding={setPadding}
        borderRadius={borderRadius}
        setBorderRadius={setBorderRadius}
        selectedFmt={selectedFmt}
        setSelectedFmt={setSelectedFmt}
        themes={THEMES}
        selectedTheme={selectedTheme}
        setSelectedTheme={setSelectedTheme}
        customBgColor={customBgColor}
        setCustomBgColor={setCustomBgColor}
        customTextColor={customTextColor}
        setCustomTextColor={setCustomTextColor}
        backdropBlur={backdropBlur}
        setBackdropBlur={setBackdropBlur}
        glassOverlayColor={glassOverlayColor}
        setGlassOverlayColor={setGlassOverlayColor}
        glassOverlayOpacity={glassOverlayOpacity}
        setGlassOverlayOpacity={setGlassOverlayOpacity}
        glassTextColor={glassTextColor}
        setGlassTextColor={setGlassTextColor}
        borders={BORDERS}
        selectedBorder={selectedBorder}
        setSelectedBorder={setSelectedBorder}
        customBorderColor={customBorderColor}
        setCustomBorderColor={setCustomBorderColor}
        customBorderWidth={customBorderWidth}
        setCustomBorderWidth={setCustomBorderWidth}
        cornerOpacity={cornerOpacity}
        setCornerOpacity={setCornerOpacity}
        showBanner={showBanner}
        headerStyle={headerStyle}
        setHeaderStyle={setHeaderStyle}
        arabicFont={arabicFont}
        setArabicFont={setArabicFont}
        arSize={arSize}
        setArSize={setArSize}
        arLineHeight={arLineHeight}
        setArLineHeight={setArLineHeight}
        arAlign={arAlign}
        setArAlign={setArAlign}
        translationFont={translationFont}
        setTranslationFont={setTranslationFont}
        transSize={transSize}
        setTransSize={setTransSize}
        transAlign={transAlign}
        setTransAlign={setTransAlign}
        heightMode={heightMode}
        setHeightMode={setHeightMode}
      />
    </div>
  );
}
