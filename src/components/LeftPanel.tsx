import React from "react";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { BookOpen, Eye, RefreshCw, PanelLeftClose, Sparkles, Languages, FileText, Award } from "lucide-react";
import { cn } from "@/lib/utils";

interface Surah {
  surahName: string;
  surahNameArabic: string;
  totalAyah: number;
}

interface Verse {
  english?: string;
  translation?: string;
  arabic?: string;
  text?: string;
  id?: number;
  verse?: string;
  words?: any[];
}

interface LeftPanelProps {
  leftCollapsed: boolean;
  setLeftCollapsed: (val: boolean) => void;
  surahs: Surah[];
  surahIndex: string;
  handleSurahChange: (val: string) => void;
  fromVerse: string;
  handleFromVerseChange: (val: string) => void;
  toVerse: string;
  handleToVerseChange: (val: string) => void;
  maxVerses: number;
  loading: boolean;
  loadVerses: () => void;
  error: string | null;
  currentSurahObj: Surah | undefined;
  showBanner: boolean;
  setShowBanner: (val: boolean) => void;
  showBasmala: boolean;
  setShowBasmala: (val: boolean) => void;
  showTranslit: boolean;
  setShowTranslit: (val: boolean) => void;
  showTranslation: boolean;
  setShowTranslation: (val: boolean) => void;
  showBrand: boolean;
  setShowBrand: (val: boolean) => void;
  customBranding: string;
  setCustomBranding: (val: string) => void;
  verses: Verse[];
}

export const LeftPanel: React.FC<LeftPanelProps> = ({
  leftCollapsed,
  setLeftCollapsed,
  surahs,
  surahIndex,
  handleSurahChange,
  fromVerse,
  handleFromVerseChange,
  toVerse,
  handleToVerseChange,
  maxVerses,
  loading,
  loadVerses,
  error,
  currentSurahObj,
  showBanner,
  setShowBanner,
  showBasmala,
  setShowBasmala,
  showTranslit,
  setShowTranslit,
  showTranslation,
  setShowTranslation,
  showBrand,
  setShowBrand,
  customBranding,
  setCustomBranding,
  verses,
}) => {
  return (
    <aside
      className={cn(
        "flex flex-col h-full bg-[#121315] border-r border-[#1e2023] transition-all duration-300 select-none shrink-0 overflow-hidden",
        "lg:relative fixed inset-y-0 left-0 z-50",
        leftCollapsed ? "w-0 border-r-0 -translate-x-full lg:translate-x-0" : "w-80 translate-x-0"
      )}
    >
      <div className="flex items-center justify-between p-4.5 border-b border-[#1e2023]">
        <h1 className="font-bold text-sm tracking-wide flex items-center gap-2">
          <span>🕌</span> Mushaf Screenshot
        </h1>
        <Button
          variant="ghost"
          size="icon-sm"
          className="hover:bg-[#1e2023] text-muted-foreground hover:text-foreground cursor-pointer"
          onClick={() => setLeftCollapsed(true)}
          title="Collapse Sidebar"
        >
          <PanelLeftClose className="size-4" />
        </Button>
      </div>

      <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-6">
        {/* Source Selection */}
        <div className="flex flex-col gap-3">
          <span className="text-[10px] font-bold tracking-wider uppercase text-muted-foreground flex items-center gap-1.5">
            <BookOpen className="size-3.5 text-gold" /> Quran Source
          </span>

          {/* Surah Dropdown */}
          <div className="flex flex-col gap-1">
            <label className="text-xs text-muted-foreground">Select Surah</label>
            {surahs.length === 0 ? (
              <div className="text-xs text-[#a0a0a8] py-2">Loading surahs...</div>
            ) : (
              <Select value={surahIndex} onValueChange={(val) => val && handleSurahChange(val)}>
                <SelectTrigger className="w-full bg-[#18191b] border-[#2c2e33] text-sm h-9 cursor-pointer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#18191b] border-[#2c2e33] text-foreground max-h-72">
                  {surahs.map((s, idx) => (
                    <SelectItem key={idx} value={String(idx + 1)} className="cursor-pointer">
                      {idx + 1}. {s.surahName} ({s.surahNameArabic})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>

          {/* Verse Range Dropdowns */}
          <div className="grid grid-cols-2 gap-3 mt-1">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-muted-foreground">From Ayah</label>
              <Select value={fromVerse} onValueChange={(val) => val && handleFromVerseChange(val)}>
                <SelectTrigger className="w-full bg-[#18191b] border-[#2c2e33] text-sm h-9 cursor-pointer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#18191b] border-[#2c2e33] text-foreground max-h-56">
                  {Array.from({ length: maxVerses }, (_, i) => (
                    <SelectItem key={i} value={String(i + 1)} className="cursor-pointer">
                      {i + 1}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs text-muted-foreground">To Ayah</label>
              <Select value={toVerse} onValueChange={(val) => val && handleToVerseChange(val)}>
                <SelectTrigger className="w-full bg-[#18191b] border-[#2c2e33] text-sm h-9 cursor-pointer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#18191b] border-[#2c2e33] text-foreground max-h-56">
                  {Array.from({ length: maxVerses }, (_, i) => (
                    <SelectItem key={i} value={String(i + 1)} className="cursor-pointer">
                      {i + 1}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            className="mt-2 bg-[#d4a843] hover:bg-[#b8923a] text-black font-semibold h-9 tracking-wide cursor-pointer w-full"
            onClick={loadVerses}
            disabled={loading}
          >
            {loading ? (
              <>
                <RefreshCw className="size-4 animate-spin mr-1.5" /> Loading...
              </>
            ) : (
              "Load Ayahs"
            )}
          </Button>
        </div>

        <div className="h-px bg-[#1e2023]" />

        {/* Visibility Toggles */}
        <div className="flex flex-col gap-4">
          <span className="text-[10px] font-bold tracking-wider uppercase text-muted-foreground flex items-center gap-1.5">
            <Eye className="size-3.5 text-gold" /> Components Visibility
          </span>

          <div className="grid grid-cols-1 gap-2">
            {[
              { label: "Header Banner", value: showBanner, setter: setShowBanner, icon: BookOpen },
              { label: "Basmala (Opening)", value: showBasmala, setter: setShowBasmala, icon: Sparkles },
              { label: "Transliteration", value: showTranslit, setter: setShowTranslit, icon: Languages },
              { label: "English Translation", value: showTranslation, setter: setShowTranslation, icon: FileText },
              { label: "Branding Footer", value: showBrand, setter: setShowBrand, icon: Award },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  onClick={() => item.setter(!item.value)}
                  className={cn(
                    "flex items-center justify-between p-2.5 rounded-lg border text-left cursor-pointer transition-all w-full select-none",
                    item.value
                      ? "border-[#d4a843]/50 bg-[#d4a843]/5 text-[#f3f4f6]"
                      : "border-[#2c2e33] bg-transparent text-[#80808a] hover:bg-[#18191b] hover:text-[#f3f4f6]"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <Icon className={cn("size-3.5", item.value ? "text-[#d4a843]" : "text-[#80808a]")} />
                    <span className="text-xs font-medium">{item.label}</span>
                  </div>
                  <div className={cn(
                    "w-7 h-4 rounded-full p-0.5 transition-colors duration-200 ease-in-out flex items-center shrink-0",
                    item.value ? "bg-[#d4a843]" : "bg-[#2c2e33]"
                  )}>
                    <div className={cn(
                      "bg-[#121315] w-3 h-3 rounded-full shadow-md transform duration-200 ease-in-out",
                      item.value ? "translate-x-3" : "translate-x-0"
                    )} />
                  </div>
                </button>
              );
            })}
          </div>

          {showBrand && (
            <div className="flex flex-col gap-1 mt-2">
              <label className="text-[11px] text-[#a0a0a8]">Custom Branding Text</label>
              <input
                type="text"
                className="bg-[#18191b] border border-[#2c2e33] rounded px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#d4a843]"
                value={customBranding}
                onChange={(e) => setCustomBranding(e.target.value)}
              />
            </div>
          )}
        </div>
      </div>

      {/* Load Status Info */}
      <div className="p-4 border-t border-[#1e2023] bg-[#0c0d0f] text-center text-xs text-[#a0a0a8]">
        {error && <p className="text-red-400 mb-1">{error}</p>}
        {!error && verses.length > 0 && (
          <p className="text-emerald-400">✓ Active Surah: {currentSurahObj?.surahName}</p>
        )}
      </div>
    </aside>
  );
};
