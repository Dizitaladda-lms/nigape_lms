"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe, Search } from "lucide-react";

export const COUNTRIES = [
  { code: "IN", iso: "in", name: "India", lang: "en", label: "English" },
  { code: "IN_HI", iso: "in", name: "India (Hindi)", lang: "hi", label: "हिंदी" },
  { code: "US", iso: "us", name: "United States", lang: "en", label: "English" },
  { code: "GB", iso: "gb", name: "United Kingdom", lang: "en", label: "English" },
  { code: "AE", iso: "ae", name: "United Arab Emirates", lang: "ar", label: "العربية" },
  { code: "SA", iso: "sa", name: "Saudi Arabia", lang: "ar", label: "العربية" },
  { code: "FR", iso: "fr", name: "France", lang: "fr", label: "Français" },
  { code: "DE", iso: "de", name: "Germany", lang: "de", label: "Deutsch" },
  { code: "ES", iso: "es", name: "Spain", lang: "es", label: "Español" },
  { code: "IT", iso: "it", name: "Italy", lang: "it", label: "Italiano" },
  { code: "JP", iso: "jp", name: "Japan", lang: "ja", label: "日本語" },
  { code: "KR", iso: "kr", name: "South Korea", lang: "ko", label: "한국어" },
  { code: "CN", iso: "cn", name: "China", lang: "zh-CN", label: "中文" },
  { code: "RU", iso: "ru", name: "Russia", lang: "ru", label: "Русский" },
  { code: "BR", iso: "br", name: "Brazil", lang: "pt", label: "Português" },
  { code: "CA", iso: "ca", name: "Canada", lang: "en", label: "English" },
  { code: "AU", iso: "au", name: "Australia", lang: "en", label: "English" },
];

function CountryFlag({ iso, className = "h-4 w-6" }) {
  const base = `inline-block shrink-0 overflow-hidden rounded-[3px] border border-black/10 shadow-xs ${className}`;
  switch (iso) {
    case "in":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="5.33" fill="#FF9933" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#138808" />
          <circle cx="12" cy="8" r="2.1" fill="none" stroke="#000080" strokeWidth="0.7" />
          <circle cx="12" cy="8" r="0.6" fill="#000080" />
        </svg>
      );
    case "us":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect y="0" width="24" height="2.2" fill="#B22234" />
          <rect y="4.5" width="24" height="2.2" fill="#B22234" />
          <rect y="9.1" width="24" height="2.2" fill="#B22234" />
          <rect y="13.7" width="24" height="2.3" fill="#B22234" />
          <rect width="10.5" height="8.8" fill="#3C3B6E" />
        </svg>
      );
    case "gb":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0 L24 16 M24 0 L0 16" stroke="#FFFFFF" strokeWidth="2.8" />
          <path d="M0 0 L24 16 M24 0 L0 16" stroke="#C8102E" strokeWidth="1.4" />
          <path d="M12 0 V16 M0 8 H24" stroke="#FFFFFF" strokeWidth="4.2" />
          <path d="M12 0 V16 M0 8 H24" stroke="#C8102E" strokeWidth="2.4" />
        </svg>
      );
    case "ae":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect x="6" y="0" width="18" height="5.33" fill="#00732F" />
          <rect x="6" y="5.33" width="18" height="5.34" fill="#FFFFFF" />
          <rect x="6" y="10.67" width="18" height="5.33" fill="#000000" />
          <rect width="6" height="16" fill="#FF0000" />
        </svg>
      );
    case "sa":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#006C35" />
          <path d="M6 6.5 H18 M7 10.5 H17" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "fr":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="8" height="16" fill="#0055A4" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#EF4135" />
        </svg>
      );
    case "de":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="5.33" fill="#000000" />
          <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
          <rect y="10.67" width="24" height="5.33" fill="#FFCE00" />
        </svg>
      );
    case "es":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="4" fill="#AA151B" />
          <rect y="4" width="24" height="8" fill="#F1BF00" />
          <rect y="12" width="24" height="4" fill="#AA151B" />
        </svg>
      );
    case "it":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="8" height="16" fill="#009246" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#CE2B37" />
        </svg>
      );
    case "jp":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4.5" fill="#BC002D" />
        </svg>
      );
    case "kr":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <path d="M12 4 A4 4 0 0 1 12 12 A2 2 0 0 1 12 8 A2 2 0 0 0 12 4 Z" fill="#CD2E3A" />
          <path d="M12 12 A4 4 0 0 1 12 4 A2 2 0 0 0 12 8 A2 2 0 0 1 12 12 Z" fill="#0047A0" />
        </svg>
      );
    case "cn":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#DE2910" />
          <polygon points="5,2.5 5.8,4.9 8.3,4.9 6.3,6.3 7,8.7 5,7.3 3,8.7 3.7,6.3 1.7,4.9 4.2,4.9" fill="#FFDE00" />
        </svg>
      );
    case "ru":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="5.33" fill="#FFFFFF" />
          <rect y="5.33" width="24" height="5.34" fill="#0039A6" />
          <rect y="10.67" width="24" height="5.33" fill="#D52B1E" />
        </svg>
      );
    case "br":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#009C3B" />
          <polygon points="12,2 21,8 12,14 3,8" fill="#FFDF00" />
          <circle cx="12" cy="8" r="3" fill="#002776" />
        </svg>
      );
    case "ca":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="6" height="16" fill="#FF0000" />
          <rect x="6" width="12" height="16" fill="#FFFFFF" />
          <rect x="18" width="6" height="16" fill="#FF0000" />
          <circle cx="12" cy="8" r="2.8" fill="#FF0000" />
        </svg>
      );
    case "au":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#00008B" />
          <rect width="10" height="7" fill="#012169" />
          <path d="M5 0 V7 M0 3.5 H10" stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M5 0 V7 M0 3.5 H10" stroke="#FF0000" strokeWidth="1" />
          <circle cx="18" cy="5" r="1" fill="#FFFFFF" />
          <circle cx="16" cy="11" r="1.2" fill="#FFFFFF" />
          <circle cx="20" cy="10" r="0.9" fill="#FFFFFF" />
        </svg>
      );
    default:
      return <Globe className="h-4 w-4 text-[#6d28d9]" aria-hidden="true" />;
  }
}

const setGoogleTranslateCookies = (cookieValue) => {
  const host = window.location.hostname;
  document.cookie = `googtrans=${cookieValue}; path=/;`;
  document.cookie = `googtrans=${cookieValue}; domain=${host}; path=/;`;
  document.cookie = `googtrans=${cookieValue}; domain=.${host}; path=/;`;
};

const loadGoogleTranslate = () => {
  if (window.googleTranslateElementInit) {
    return;
  }

  if (!document.getElementById("google_translate_element")) {
    const container = document.createElement("div");
    container.id = "google_translate_element";
    container.style.display = "none";
    document.body.appendChild(container);
  }

  window.googleTranslateElementInit = () => {
    new window.googleTranslateElement(
      {
        pageLanguage: "en",
        autoDisplay: false,
        includedLanguages: "en,hi,ar,fr,de,es,it,ja,ko,zh-CN,ru,pt",
      },
      "google_translate_element"
    );
  };

  const script = document.createElement("script");
  script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  script.async = true;
  document.body.appendChild(script);
};

export default function CountrySelector({ isMobile = false }) {
  const [selected, setSelected] = useState(COUNTRIES[0]);
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);

  useEffect(() => {
    const savedCode = localStorage.getItem("selected_country_code");
    if (savedCode) {
      const found = COUNTRIES.find((c) => c.code === savedCode);
      if (found) {
        queueMicrotask(() => setSelected(found));
        if (found.lang !== "en") {
          loadGoogleTranslate();
        }
      }
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const changeLanguage = (country) => {
    setSelected(country);
    setIsOpen(false);
    setSearchQuery("");
    localStorage.setItem("selected_country_code", country.code);

    const langCode = country.lang;
    setGoogleTranslateCookies(`/en/${langCode}`);

    const selectElem = document.querySelector(".goog-te-combo");
    if (selectElem) {
      selectElem.value = langCode;
      selectElem.dispatchEvent(new Event("change"));
    } else {
      window.location.reload();
    }
  };

  const filteredCountries = COUNTRIES.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.lang.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`relative ${isMobile ? "w-full" : "inline-block"}`} ref={dropdownRef}>
      {/* Selector Pill Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={`Select country and language, current: ${selected.name}`}
        aria-expanded={isOpen}
        className={`group relative flex min-h-[38px] items-center justify-between gap-2 rounded-full border border-purple-200 bg-purple-50/90 px-3 py-1.5 text-xs font-semibold text-[#14122b] shadow-sm transition-all duration-200 hover:border-[#6d28d9]/50 hover:bg-purple-100/80 ${
          isMobile ? "w-full px-4 py-2.5" : ""
        }`}
      >
        <div className="flex items-center gap-2 truncate">
          <CountryFlag iso={selected.iso} className="h-3.5 w-5" />
          <span className="truncate text-xs font-bold tracking-wide text-[#14122b] sm:text-sm">
            {selected.name}
          </span>
          <span className="inline-flex items-center rounded-full bg-[#6d28d9]/12 px-2 py-0.5 text-[10px] font-bold text-[#6d28d9] uppercase">
            {selected.lang.toUpperCase()}
          </span>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#6d28d9] transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Dropdown Modal */}
      {isOpen && (
        <div
          className={`absolute z-50 mt-2 flex flex-col rounded-2xl border border-purple-200 bg-white p-2 text-[#14122b] shadow-[0_20px_50px_rgba(109,40,217,0.18)] transition-all duration-200 ${
            isMobile ? "left-0 right-0 w-full" : "right-0 w-72 sm:w-80"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-purple-100 px-3 py-2 text-xs font-bold">
            <span className="flex items-center gap-1.5 text-[#6d28d9]">
              <Globe className="h-4 w-4" aria-hidden="true" />
              Select Country &amp; Language
            </span>
            <span className="text-[10px] font-semibold text-[#64748b]">
              {COUNTRIES.length} Countries
            </span>
          </div>

          {/* Search Box */}
          <div className="relative my-2 px-1">
            <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748b]" aria-hidden="true" />
            <input
              type="text"
              placeholder="Search country or language..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-purple-200 bg-[#faf8ff] py-1.5 pl-9 pr-3 text-xs text-[#14122b] placeholder-[#64748b] outline-none transition-all focus:border-[#6d28d9] focus:ring-1 focus:ring-[#6d28d9]/30"
            />
          </div>

          {/* Country List */}
          <div className="max-h-64 space-y-1 overflow-y-auto pr-1">
            {filteredCountries.length > 0 ? (
              filteredCountries.map((country) => {
                const isSelected = country.code === selected.code;
                return (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => changeLanguage(country)}
                    className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs transition-all duration-150 ${
                      isSelected
                        ? "border border-purple-300 bg-purple-50 font-semibold text-[#14122b]"
                        : "border border-transparent text-[#4b4866] hover:bg-purple-50/70 hover:text-[#14122b]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <CountryFlag iso={country.iso} className="h-4 w-6" />
                      <div className="flex flex-col items-start truncate">
                        <span className="truncate font-semibold text-[#14122b]">{country.name}</span>
                        <span className="text-[10px] text-[#64748b]">{country.label}</span>
                      </div>
                    </div>
                    {isSelected ? (
                      <Check className="h-4 w-4 shrink-0 text-[#6d28d9]" strokeWidth={2.8} aria-hidden="true" />
                    ) : (
                      <span className="font-mono text-[10px] font-semibold text-[#64748b] uppercase group-hover:text-[#6d28d9]">
                        {country.lang}
                      </span>
                    )}
                  </button>
                );
              })
            ) : (
              <div className="py-6 text-center text-xs text-[#64748b]">
                No matching country found.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
