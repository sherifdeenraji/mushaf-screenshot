import React from "react";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Slider } from "./ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Settings2,
  Maximize2,
  Palette,
  Type,
  PanelRightClose,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SliderFieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  valueFormatter?: (val: number) => string;
  onChange: (val: number) => void;
}

const SliderField: React.FC<SliderFieldProps> = ({
  label,
  value,
  min,
  max,
  step,
  unit = "",
  valueFormatter,
  onChange,
}) => {
  const decrement = () => onChange(Math.max(min, Number((value - step).toFixed(2))));
  const increment = () => onChange(Math.min(max, Number((value + step).toFixed(2))));

  return (
    <div className="space-y-1.5 select-none">
      <div className="flex justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="text-gold font-semibold">
          {valueFormatter ? valueFormatter(value) : `${value}${unit}`}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          className="w-7 h-7 p-0 flex items-center justify-center border border-[#2c2e33] hover:bg-[#1e2023] rounded text-[#80808a] hover:text-[#f3f4f6] cursor-pointer text-xs font-bold shrink-0 disabled:opacity-30 disabled:pointer-events-none"
          onClick={decrement}
          disabled={value <= min}
          type="button"
        >
          -
        </Button>
        <div className="flex-1 py-1">
          <Slider
            value={value}
            onValueChange={(val) => onChange(Array.isArray(val) ? val[0] : val)}
            min={min}
            max={max}
            step={step}
          />
        </div>
        <Button
          variant="ghost"
          className="w-7 h-7 p-0 flex items-center justify-center border border-[#2c2e33] hover:bg-[#1e2023] rounded text-[#80808a] hover:text-[#f3f4f6] cursor-pointer text-xs font-bold shrink-0 disabled:opacity-30 disabled:pointer-events-none"
          onClick={increment}
          disabled={value >= max}
          type="button"
        >
          +
        </Button>
      </div>
    </div>
  );
};

interface ThemePreset {
  id: string;
  name: string;
  class: string;
  bg?: string;
  text?: string;
}

interface BorderPreset {
  id: string;
  name: string;
  class: string;
}

interface RightPanelProps {
  rightCollapsed: boolean;
  setRightCollapsed: (val: boolean) => void;
  exporting: boolean;
  copyFeedback: boolean;
  copyCardToClipboard: () => void;
  exportCardAsPng: () => void;
  
  // Layout states
  zoom: number;
  setZoom: (val: number) => void;
  customWidth: number;
  setCustomWidth: (val: number) => void;
  customHeight: number;
  setCustomHeight: (val: number) => void;
  padding: number;
  setPadding: (val: number) => void;
  borderRadius: number;
  setBorderRadius: (val: number) => void;
  selectedFmt: string;
  setSelectedFmt: (val: string) => void;
  
  // Theme & Colors
  themes: ThemePreset[];
  selectedTheme: string;
  setSelectedTheme: (val: string) => void;
  customBgColor: string;
  setCustomBgColor: (val: string) => void;
  customTextColor: string;
  setCustomTextColor: (val: string) => void;
  backdropBlur: number;
  setBackdropBlur: (val: number) => void;
  glassOverlayColor: string;
  setGlassOverlayColor: (val: string) => void;
  glassOverlayOpacity: number;
  setGlassOverlayOpacity: (val: number) => void;
  glassTextColor: string;
  setGlassTextColor: (val: string) => void;
  
  // Borders
  borders: BorderPreset[];
  selectedBorder: string;
  setSelectedBorder: (val: string) => void;
  customBorderColor: string;
  setCustomBorderColor: (val: string) => void;
  customBorderWidth: number;
  setCustomBorderWidth: (val: number) => void;
  cornerOpacity: number;
  setCornerOpacity: (val: number) => void;
  
  // Typography
  showBanner: boolean;
  headerStyle: string;
  setHeaderStyle: (val: string) => void;
  arabicFont: string;
  setArabicFont: (val: string) => void;
  arSize: number;
  setArSize: (val: number) => void;
  arLineHeight: number;
  setArLineHeight: (val: number) => void;
  arAlign: string;
  setArAlign: (val: string) => void;
  translationFont: string;
  setTranslationFont: (val: string) => void;
  transSize: number;
  setTransSize: (val: number) => void;
  transAlign: string;
  setTransAlign: (val: string) => void;
  heightMode: string;
  setHeightMode: (val: string) => void;
}

export const RightPanel: React.FC<RightPanelProps> = ({
  rightCollapsed,
  setRightCollapsed,
  exporting,
  copyFeedback,
  copyCardToClipboard,
  exportCardAsPng,
  
  zoom,
  setZoom,
  customWidth,
  setCustomWidth,
  customHeight,
  setCustomHeight,
  padding,
  setPadding,
  borderRadius,
  setBorderRadius,
  selectedFmt,
  setSelectedFmt,
  
  themes,
  selectedTheme,
  setSelectedTheme,
  customBgColor,
  setCustomBgColor,
  customTextColor,
  setCustomTextColor,
  backdropBlur,
  setBackdropBlur,
  glassOverlayColor,
  setGlassOverlayColor,
  glassOverlayOpacity,
  setGlassOverlayOpacity,
  glassTextColor,
  setGlassTextColor,
  
  borders,
  selectedBorder,
  setSelectedBorder,
  customBorderColor,
  setCustomBorderColor,
  customBorderWidth,
  setCustomBorderWidth,
  cornerOpacity,
  setCornerOpacity,
  
  showBanner,
  headerStyle,
  setHeaderStyle,
  arabicFont,
  setArabicFont,
  arSize,
  setArSize,
  arLineHeight,
  setArLineHeight,
  arAlign,
  setArAlign,
  translationFont,
  setTranslationFont,
  transSize,
  setTransSize,
  transAlign,
  setTransAlign,
  heightMode,
  setHeightMode,
}) => {
  return (
    <aside
      className={cn(
        "flex flex-col h-full bg-[#121315] border-l border-[#1e2023] transition-all duration-300 select-none shrink-0 overflow-hidden",
        "lg:relative fixed inset-y-0 right-0 z-50",
        rightCollapsed ? "w-0 border-l-0 translate-x-full lg:translate-x-0" : "w-80 translate-x-0"
      )}
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between p-4.5 border-b border-[#1e2023]">
        <span className="font-bold text-sm tracking-wide flex items-center gap-2">
          <Settings2 className="size-4 text-gold" /> Style Inspector
        </span>
        <Button
          variant="ghost"
          size="icon-sm"
          className="hover:bg-[#1e2023] text-muted-foreground hover:text-foreground cursor-pointer"
          onClick={() => setRightCollapsed(true)}
          title="Collapse Inspector"
        >
          <PanelRightClose className="size-4" />
        </Button>
      </div>

      {/* Style Tabs Container */}
      <div className="flex-1 overflow-y-auto p-5">
        <Tabs defaultValue="canvas" className="w-full flex flex-col gap-5">
          <TabsList className="bg-[#18191b] border border-[#2c2e33] p-1 w-full grid grid-cols-3 rounded-lg h-9">
            <TabsTrigger value="canvas" className="text-xs h-7 gap-1 font-semibold cursor-pointer rounded-md">
              <Maximize2 className="size-3.5" /> Canvas
            </TabsTrigger>
            <TabsTrigger value="border" className="text-xs h-7 gap-1 font-semibold cursor-pointer rounded-md">
              <Palette className="size-3.5" /> Frame
            </TabsTrigger>
            <TabsTrigger value="text" className="text-xs h-7 gap-1 font-semibold cursor-pointer rounded-md">
              <Type className="size-3.5" /> Text
            </TabsTrigger>
          </TabsList>

          {/* ─── TAB 1: CANVAS SIZES & THEMES ─── */}
          <TabsContent value="canvas" className="space-y-5.5 m-0 focus:outline-none">
            {/* Zoom / Scale */}
            <SliderField
              label="Preview Workspace Zoom"
              value={zoom}
              onChange={setZoom}
              min={0.3}
              max={1.5}
              step={0.05}
              valueFormatter={(v: number) => `${Math.round(v * 100)}%`}
            />

            <div className="h-px bg-[#1e2023]" />

            {/* Layout Dimensions Select */}
            <div className="flex flex-col gap-2">
              <label className="text-xs text-muted-foreground">Card Size Preset</label>
              <Select value={selectedFmt} onValueChange={(val) => val && setSelectedFmt(val)}>
                <SelectTrigger className="w-full bg-[#18191b] border-[#2c2e33] text-sm h-9 cursor-pointer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#18191b] border-[#2c2e33] text-foreground">
                  <SelectItem value="1:1" className="cursor-pointer">Square (1:1) — Social Post</SelectItem>
                  <SelectItem value="4:5" className="cursor-pointer">Portrait (4:5) — Instagram Feed</SelectItem>
                  <SelectItem value="9:16" className="cursor-pointer">Story (9:16) — Shorts / Tiktok</SelectItem>
                  <SelectItem value="16:9" className="cursor-pointer">Landscape (16:9) — Desktop HD</SelectItem>
                  <SelectItem value="custom" className="cursor-pointer">Custom Dimensions (px)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Height Mode / Aspect Constraint */}
            <div className="flex flex-col gap-1.5 animate-in fade-in slide-in-from-top-1 duration-150">
              <label className="text-[11px] text-muted-foreground">Height Constraint (Aspect Ratio)</label>
              <Select value={heightMode} onValueChange={(val) => val && setHeightMode(val)}>
                <SelectTrigger className="w-full bg-[#18191b] border-[#2c2e33] text-xs h-8.5 cursor-pointer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#18191b] border-[#2c2e33] text-foreground text-xs">
                  <SelectItem value="auto" className="cursor-pointer">Auto-Expand (Fit Content)</SelectItem>
                  <SelectItem value="strict" className="cursor-pointer">Strict Height (Force Ratio)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Custom Sizing Fields */}
            {selectedFmt === "custom" && (
              <div className="grid grid-cols-2 gap-3 mt-1 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] text-muted-foreground">Width (px)</label>
                  <input
                    type="number"
                    className="bg-[#18191b] border border-[#2c2e33] rounded px-3 py-1.5 text-xs text-foreground focus:outline-none focus:border-[#d4a843]"
                    value={customWidth}
                    onChange={(e) => setCustomWidth(Math.max(200, Number(e.target.value)))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] text-muted-foreground">Height (px)</label>
                  <input
                    type="number"
                    className="bg-[#18191b] border border-[#2c2e33] rounded px-3 py-1.5 text-xs text-foreground focus:outline-none focus:border-[#d4a843]"
                    value={customHeight}
                    onChange={(e) => setCustomHeight(Math.max(200, Number(e.target.value)))}
                  />
                </div>
              </div>
            )}

            {/* Card Padding & Card Border Radius */}
            <div className="flex flex-col gap-4">
              <SliderField
                label="Padding"
                value={padding}
                onChange={setPadding}
                min={12}
                max={80}
                step={1}
                unit="px"
              />

              <SliderField
                label="Roundness"
                value={borderRadius}
                onChange={setBorderRadius}
                min={0}
                max={40}
                step={1}
                unit="px"
              />
            </div>

            <div className="h-px bg-[#1e2023]" />

            {/* Themes Presets & Solid Colors */}
            <div className="flex flex-col gap-2">
              <label className="text-xs text-muted-foreground">Card Theme Preset</label>
              <Select value={selectedTheme} onValueChange={(val) => val && setSelectedTheme(val)}>
                <SelectTrigger className="w-full bg-[#18191b] border-[#2c2e33] text-sm h-9 cursor-pointer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#18191b] border-[#2c2e33] text-foreground max-h-56">
                  {themes.map((theme) => (
                    <SelectItem key={theme.id} value={theme.id} className="cursor-pointer">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-3 h-3 rounded-full border border-black/15 shadow-sm block shrink-0"
                          style={{
                            background:
                              theme.id === "custom-solid" || theme.id === "custom"
                                ? customBgColor
                                : theme.id === "custom-glass" || theme.id === "glassmorphic"
                                ? "linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05))"
                                : theme.bg,
                          }}
                        />
                        <span>{theme.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

              {/* Custom Solid Color Pickers */}
              {(selectedTheme === "custom-solid" || selectedTheme === "custom") && (
                <div className="space-y-3 mt-2 p-3 bg-[#18191b] border border-[#2c2e33] rounded-lg animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#a0a0a8]">Background Color</span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="color"
                        value={customBgColor}
                        onChange={(e) => setCustomBgColor(e.target.value)}
                        className="w-5 h-5 rounded cursor-pointer border-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={customBgColor}
                        onChange={(e) => setCustomBgColor(e.target.value)}
                        className="w-16 bg-[#0c0d0e] border border-[#2c2e33] text-[10px] text-center rounded focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#a0a0a8]">Text Color</span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="color"
                        value={customTextColor}
                        onChange={(e) => setCustomTextColor(e.target.value)}
                        className="w-5 h-5 rounded cursor-pointer border-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={customTextColor}
                        onChange={(e) => setCustomTextColor(e.target.value)}
                        className="w-16 bg-[#0c0d0e] border border-[#2c2e33] text-[10px] text-center rounded focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Custom Glassmorphic Controls */}
              {(selectedTheme === "custom-glass" || selectedTheme === "glassmorphic") && (
                <div className="space-y-4.5 mt-2 p-3 bg-[#18191b] border border-[#2c2e33] rounded-lg animate-in fade-in slide-in-from-top-1 duration-150">
                  <SliderField
                    label="Backdrop Blur"
                    value={backdropBlur}
                    onChange={setBackdropBlur}
                    min={2}
                    max={24}
                    step={1}
                    unit="px"
                  />

                  <div className="h-px bg-[#26282e] opacity-40" />

                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#a0a0a8]">Glass Overlay Color</span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="color"
                        value={glassOverlayColor}
                        onChange={(e) => setGlassOverlayColor(e.target.value)}
                        className="w-5 h-5 rounded cursor-pointer border-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={glassOverlayColor}
                        onChange={(e) => setGlassOverlayColor(e.target.value)}
                        className="w-16 bg-[#0c0d0e] border border-[#2c2e33] text-[10px] text-center rounded focus:outline-none"
                      />
                    </div>
                  </div>

                  <SliderField
                    label="Glass Overlay Opacity"
                    value={glassOverlayOpacity}
                    onChange={setGlassOverlayOpacity}
                    min={0.0}
                    max={0.9}
                    step={0.02}
                    valueFormatter={(v: number) => `${Math.round(v * 100)}%`}
                  />

                  <div className="h-px bg-[#26282e] opacity-40" />

                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#a0a0a8]">Glass Text Color</span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="color"
                        value={glassTextColor}
                        onChange={(e) => setGlassTextColor(e.target.value)}
                        className="w-5 h-5 rounded cursor-pointer border-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={glassTextColor}
                        onChange={(e) => setGlassTextColor(e.target.value)}
                        className="w-16 bg-[#0c0d0e] border border-[#2c2e33] text-[10px] text-center rounded focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
          </TabsContent>

          {/* ─── TAB 2: FRAME BORDERS ─── */}
          <TabsContent value="border" className="space-y-5 m-0 focus:outline-none">
            {/* Border Select list */}
            <div className="flex flex-col gap-3">
              <label className="text-xs text-muted-foreground">Select Frame Border Style</label>
              <div className="grid grid-cols-2 gap-2">
                {borders.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBorder(b.id)}
                    className={cn(
                      "px-3 py-2 text-xs rounded border text-left cursor-pointer transition-all hover:bg-[#1c1d21] truncate font-medium",
                      selectedBorder === b.id
                        ? "border-gold bg-[#18191b] text-white"
                        : "border-[#2c2e33] bg-transparent text-muted-foreground"
                    )}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>

            {selectedBorder !== "none" && (
              <div className="space-y-5.5 mt-2.5 p-3.5 bg-[#18191b] border border-[#2c2e33] rounded-lg animate-in fade-in slide-in-from-top-1 duration-150">
                {/* Border color */}
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Border Color / Tint</span>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="color"
                      value={customBorderColor}
                      onChange={(e) => setCustomBorderColor(e.target.value)}
                      className="w-5 h-5 rounded cursor-pointer border-0 bg-transparent"
                    />
                    <input
                      type="text"
                      value={customBorderColor}
                      onChange={(e) => setCustomBorderColor(e.target.value)}
                      className="w-16 bg-[#0c0d0e] border border-[#2c2e33] text-[10px] text-center rounded focus:outline-none"
                    />
                  </div>
                </div>

                <div className="h-px bg-[#26282e]" />

                {/* Border line width */}
                <SliderField
                  label="Border Stroke Width"
                  value={customBorderWidth}
                  onChange={setCustomBorderWidth}
                  min={0.5}
                  max={8}
                  step={0.5}
                  unit="px"
                />

                {/* Corner SVG opacity (if ornate or tezhip border is active) */}
                {(selectedBorder === "ornate" || selectedBorder === "tezhip") && (
                  <div className="space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="h-px bg-[#26282e] my-3" />
                    <SliderField
                      label="Border / Corner Opacity"
                      value={cornerOpacity}
                      onChange={setCornerOpacity}
                      min={0.0}
                      max={1.0}
                      step={0.05}
                      valueFormatter={(v: number) => `${Math.round(v * 100)}%`}
                    />
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          {/* ─── TAB 3: TYPOGRAPHY & TEXT ─── */}
          <TabsContent value="text" className="space-y-5 m-0 focus:outline-none">
            {/* Header Style Select */}
            {showBanner && (
              <div className="flex flex-col gap-2">
                <label className="text-xs text-muted-foreground">Surah Banner Header Style</label>
                <Select value={headerStyle} onValueChange={(val) => val && setHeaderStyle(val)}>
                  <SelectTrigger className="w-full bg-[#18191b] border-[#2c2e33] text-sm h-9 cursor-pointer">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#18191b] border-[#2c2e33] text-foreground">
                    <SelectItem value="mushaf-svg" className="cursor-pointer">Default SVG Frame</SelectItem>
                    <SelectItem value="surah-name-v2" className="cursor-pointer">Surah Name V2 Font (Calligraphic Text)</SelectItem>
                    <SelectItem value="surah-header" className="cursor-pointer">Surah Header Font (Ornamental Box Frame)</SelectItem>
                  </SelectContent>
                </Select>
                <div className="h-px bg-[#1e2023] my-1" />
              </div>
            )}

            {/* Arabic Font Select */}
            <div className="flex flex-col gap-2">
              <label className="text-xs text-muted-foreground">Arabic Typography Font</label>
              <Select value={arabicFont} onValueChange={(val) => val && setArabicFont(val)}>
                <SelectTrigger className="w-full bg-[#18191b] border-[#2c2e33] text-sm h-9 cursor-pointer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#18191b] border-[#2c2e33] text-foreground max-h-56">
                  <SelectItem value="'Amiri Quran','Amiri',serif" className="cursor-pointer font-serif">Amiri Quran</SelectItem>
                  <SelectItem value="'Scheherazade New',serif" className="cursor-pointer font-serif">Scheherazade</SelectItem>
                  <SelectItem value="'Noto Naskh Arabic',serif" className="cursor-pointer font-serif">Noto Naskh</SelectItem>
                  <SelectItem value="'Lateef',serif" className="cursor-pointer font-serif">Lateef</SelectItem>
                  <SelectItem value="'KFGQPC Nastaleeq',serif" className="cursor-pointer font-serif">KFGQPC Nastaleeq</SelectItem>
                  <SelectItem value="'Indopak Nastaleeq',serif" className="cursor-pointer font-serif">Indopak Nastaleeq</SelectItem>
                  <SelectItem value="'QPC V2',serif" className="cursor-pointer font-serif">QPC V2 (Uthmanic)</SelectItem>
                  <SelectItem value="'QPC V4 Tajweed',serif" className="cursor-pointer font-serif">QPC V4 Tajweed</SelectItem>
                  <SelectItem value="'Digital Khatt V1',serif" className="cursor-pointer font-serif">Digital Khatt V1</SelectItem>
                  <SelectItem value="'Digital Khatt V2',serif" className="cursor-pointer font-serif">Digital Khatt V2</SelectItem>
                  <SelectItem value="'MeQuran',serif" className="cursor-pointer font-serif">MeQuran (Remote)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Arabic Size Slider */}
            <SliderField
              label="Arabic Font Size"
              value={arSize}
              onChange={setArSize}
              min={18}
              max={52}
              step={1}
              unit="px"
            />

            {/* Arabic Line Height Slider */}
            <SliderField
              label="Arabic Line Spacing"
              value={arLineHeight}
              onChange={setArLineHeight}
              min={1.5}
              max={3.2}
              step={0.1}
              unit=""
            />

            {/* Arabic Alignment selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-muted-foreground">Arabic Text Alignment</label>
              <div className="grid grid-cols-3 gap-1 bg-[#18191b] p-0.5 rounded border border-[#2c2e33]">
                {["right", "center", "justify"].map((align) => (
                  <button
                    key={align}
                    onClick={() => setArAlign(align)}
                    className={cn(
                      "text-xs capitalize py-1 px-2.5 rounded cursor-pointer transition-colors text-center font-medium",
                      arAlign === align
                        ? "bg-[#2c2e33] text-white"
                        : "text-muted-foreground hover:text-white"
                    )}
                  >
                    {align}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-px bg-[#1e2023]" />

            {/* Translation Font Select */}
            <div className="flex flex-col gap-2">
              <label className="text-xs text-muted-foreground">Translation Typography Font</label>
              <Select value={translationFont} onValueChange={(val) => val && setTranslationFont(val)}>
                <SelectTrigger className="w-full bg-[#18191b] border-[#2c2e33] text-sm h-9 cursor-pointer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#18191b] border-[#2c2e33] text-foreground">
                  <SelectItem value="'Crimson Text',serif" className="cursor-pointer font-serif">Crimson Text</SelectItem>
                  <SelectItem value="'IM Fell English',serif" className="cursor-pointer font-serif">IM Fell English</SelectItem>
                  <SelectItem value="-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" className="cursor-pointer font-sans">System Sans</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Translation Size Slider */}
            <SliderField
              label="Translation Font Size"
              value={transSize}
              onChange={setTransSize}
              min={11}
              max={26}
              step={0.5}
              unit="px"
            />

            {/* Translation Alignment selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-muted-foreground">Translation Alignment</label>
              <div className="grid grid-cols-3 gap-1 bg-[#18191b] p-0.5 rounded border border-[#2c2e33]">
                {["left", "center", "right"].map((align) => (
                  <button
                    key={align}
                    onClick={() => setTransAlign(align)}
                    className={cn(
                      "text-xs capitalize py-1 px-2.5 rounded cursor-pointer transition-colors text-center font-medium",
                      transAlign === align
                        ? "bg-[#2c2e33] text-white"
                        : "text-muted-foreground hover:text-white"
                    )}
                  >
                    {align}
                  </button>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Export / Render Action Footer */}
      <div className="p-4 border-t border-[#1e2023] bg-[#0c0d0f] grid grid-cols-2 gap-2">
        <Button
          className="bg-gold hover:bg-gold-dark text-black font-semibold h-9.5 text-xs tracking-wide cursor-pointer w-full px-1"
          onClick={copyCardToClipboard}
          disabled={exporting}
          title="Copy Image to Clipboard"
        >
          {exporting ? "Copying..." : copyFeedback ? "✓ Copied!" : "Copy Image"}
        </Button>
        <Button
          variant="outline"
          className="border-[#2c2e33] hover:bg-[#18191b] text-foreground font-semibold h-9.5 text-xs tracking-wide cursor-pointer w-full px-1"
          onClick={exportCardAsPng}
          disabled={exporting}
          title="Export High-Res PNG"
        >
          {exporting ? "Exporting..." : "Export PNG"}
        </Button>
      </div>
    </aside>
  );
};
