"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Globe,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Menu,
  X,
  Mail,
  Check,
} from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [language, setLanguage] = useState("English");
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [subscribeModalOpen, setSubscribeModalOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const navRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
    setLangDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
        setLangDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchRef.current?.focus(), 80);
  }, [searchOpen]);

  const toggleMenu = (key: string) =>
    setActiveMenu((prev) => (prev === key ? null : key));

  const SEARCH_ITEMS = [
    { title: "Deva Centre - Mental health", category: "Current Project", link: "/programs/navjeevan-clinic" },
    { title: "Annapurna Centre - Livelihood", category: "Current Project", link: "/programs/nakuti-raghunath-school" },
    { title: "Child Education Program (CEP)", category: "Current Project", link: "/programs/ambedkar-school" },
    { title: "Helpline Emergency", category: "Emergency", link: "tel:7007453168" },
    { title: "Gangotri School", category: "Past Project", link: "/programs/gangotri-centre" },
    { title: "Ambedkar School", category: "Past Project", link: "/programs/ambedkar-school" },
    { title: "Navjeevan - Leprosy", category: "Past Project", link: "/programs/navjeevan-clinic" },
    { title: "Nakuti Raghunath Puri School", category: "Past Project", link: "/programs/nakuti-raghunath-school" },
    { title: "About Dr. Tulsi and Team", category: "Who We Are", link: "/about" },
    { title: "Impact", category: "Stories & Impact", link: "/our-impact" },
    { title: "Strategic Plan", category: "Who We Are", link: "/our-work" },
    { title: "Transparency", category: "Who We Are", link: "/fcra" },
    { title: "Research and knowledge", category: "Research", link: "/knowledge" },
    { title: "Success Stories", category: "Stories", link: "/stories" },
    { title: "Latest events", category: "Events", link: "/events" },
    { title: "Donate", category: "Take Action", link: "/donate" },
  ];

  const results = searchQuery.trim()
    ? SEARCH_ITEMS.filter(
        (i) =>
          i.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          i.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const NAV_ITEMS = [
    { key: "who-we-are", label: "Who we are" },
    { key: "what-we-do", label: "What we do" },
    { key: "research-and-reports", label: "Research and reports" },
    { key: "stories-and-impact", label: "Stories and impact" },
    { key: "latest-events", label: "Latest events" },
    { key: "take-action", label: "Take action" },
  ];

  return (
    <div ref={navRef} className="sticky top-0 left-0 right-0 z-50 w-full select-none">

      {/* ═══════════════════════════════════════════════════════════════
          BAND 1 — Thin top utility strip  (white, 30px, language picker)
          ═══════════════════════════════════════════════════════════════ */}
      <div style={{ backgroundColor: "#ffffff", borderBottom: "1px solid #e5e7eb" }}
           className="w-full h-[30px] flex items-center text-xs text-gray-600">
        <div className="max-w-7xl mx-auto w-full px-6 flex items-center justify-between">
          <span className="hidden sm:block text-[11px] text-gray-500">
            Deva International Society for Child Care (DISCC) · Varanasi, India
          </span>
          <span className="sm:hidden text-[11px] text-gray-500">DISCC India</span>

          {/* Language picker */}
          <div className="relative ml-auto">
            <button
              onClick={() => setLangDropdownOpen((v) => !v)}
              className="flex items-center gap-1 text-[11px] font-semibold text-gray-700 hover:text-[#1CABE2] transition-colors cursor-pointer py-1"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language}</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            <AnimatePresence>
              {langDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.14 }}
                  className="absolute right-0 top-full mt-1 w-36 bg-white border border-gray-200 rounded shadow-lg py-1 z-50"
                >
                  {["English", "Français", "Español", "हिन्दी"].map((l) => (
                    <button
                      key={l}
                      onClick={() => { setLanguage(l); setLangDropdownOpen(false); }}
                      className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-gray-50 transition-colors ${
                        language === l ? "font-bold text-[#1CABE2]" : "text-gray-700"
                      }`}
                    >
                      {l}
                      {language === l && <Check className="w-3 h-3 text-[#1CABE2]" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          BAND 2 — Cyan brand bar  (exact UNICEF #1CABE2)
          LEFT  : [logo circle] | Deva international Society for child care
          RIGHT : [Press and Media]  [Donate]
          ═══════════════════════════════════════════════════════════════ */}
      <div style={{ backgroundColor: "#1CABE2" }} className="w-full py-3 sm:py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* ── LEFT: Logo + pipe + name ── */}
          <Link
            href="/"
            onClick={() => setActiveMenu(null)}
            className="flex items-center gap-3.5 sm:gap-4"
          >
            {/* Circular white logo badge (larger & highlighted) */}
            <div
              className="relative shrink-0 rounded-full overflow-hidden bg-white shadow-sm"
              style={{ width: 58, height: 58 }}
            >
              <Image
                src="/images/discc/logo.png"
                alt="DISCC"
                fill
                sizes="58px"
                className="object-contain p-1"
                priority
              />
            </div>

            {/* White pipe divider */}
            <span
              style={{ color: "rgba(255,255,255,0.8)", fontSize: 34, fontWeight: 300, lineHeight: 1 }}
            >
              |
            </span>

            {/* Full name — bigger & bold for clear visibility */}
            <span
              style={{ color: "#ffffff", letterSpacing: "0.01em", lineHeight: 1.25 }}
              className="hidden sm:inline text-base sm:text-lg lg:text-xl font-bold"
            >
              Deva international Society for child care
            </span>
          </Link>

          {/* ── RIGHT: Press and Media + Donate + mobile toggle ── */}
          <div className="flex items-center gap-3">

            {/* Press and Media — outlined, white border, white text */}
            <Link
              href="/events"
              style={{
                border: "2px solid #000",
                color: "#000",
                backgroundColor: "transparent",
                padding: "6px 16px",
                fontSize: 13,
                fontWeight: 700,
                borderRadius: 2,
                whiteSpace: "nowrap",
              }}
              className="hidden sm:inline-flex items-center hover:bg-black/10 transition-colors"
            >
              Press and Media
            </Link>

            {/* Donate — solid white, black bold text */}
            <Link
              href="/donate"
              style={{
                backgroundColor: "#ffffff",
                color: "#000000",
                padding: "6px 20px",
                fontSize: 13,
                fontWeight: 700,
                borderRadius: 2,
                whiteSpace: "nowrap",
              }}
              className="inline-flex items-center hover:bg-gray-100 transition-colors"
            >
              Donate
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-1.5 text-white hover:bg-white/20 rounded transition-colors cursor-pointer"
              aria-label="Open menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          BAND 3 — White navigation bar (Right-aligned like UNICEF)
          Who we are | What we do | Research and reports | Stories and impact | Take action | Search
          ═══════════════════════════════════════════════════════════════ */}
      <div
        style={{ backgroundColor: "#ffffff", borderBottom: "1px solid #e5e7eb" }}
        className="w-full relative"
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-end px-6 h-[48px] gap-2">

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center h-full gap-1" aria-label="Main Navigation">
            {NAV_ITEMS.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => toggleMenu(key)}
                onMouseEnter={() => setActiveMenu(key)}
                className={`h-full px-3.5 flex items-center gap-1 text-[14px] font-semibold transition-all border-b-[3px] cursor-pointer ${
                  activeMenu === key
                    ? "text-[#1CABE2] border-[#1CABE2] bg-gray-50"
                    : "text-gray-800 border-transparent hover:text-[#1CABE2]"
                }`}
              >
                {label}
                {activeMenu === key
                  ? <ChevronUp className="w-3.5 h-3.5 text-[#1CABE2]" />
                  : <ChevronDown className="w-3.5 h-3.5 text-gray-400" />}
              </button>
            ))}
          </nav>

          {/* Search button */}
          <button
            onClick={() => { setActiveMenu(null); setSearchOpen((v) => !v); }}
            onMouseEnter={() => setActiveMenu(null)}
            className="flex items-center gap-1.5 text-[13px] font-semibold text-gray-700 hover:text-[#1CABE2] transition-colors cursor-pointer p-2"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>

        {/* Search bar (expand) */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="w-full bg-gray-50 border-t border-gray-200 overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-6 py-3">
                <div className="relative max-w-2xl mx-auto flex items-center">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 pointer-events-none" />
                  <input
                    ref={searchRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search programs, reports, stories..."
                    className="w-full pl-9 pr-9 py-2 bg-white border border-gray-300 rounded text-sm text-gray-800 focus:outline-none focus:border-[#1CABE2]"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery("")} className="absolute right-3 text-gray-400 hover:text-gray-700">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {searchQuery.trim() && (
                  <div className="max-w-2xl mx-auto mt-2 bg-white border border-gray-200 rounded shadow-sm divide-y divide-gray-100 max-h-56 overflow-y-auto">
                    {results.length > 0 ? results.map((r, i) => (
                      <Link
                        key={i}
                        href={r.link}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between px-3 py-2.5 text-sm hover:bg-gray-50 transition-colors"
                      >
                        <span className="font-semibold text-gray-900">{r.title}</span>
                        <span className="text-[10px] font-bold text-[#1CABE2] bg-blue-50 px-2 py-0.5 rounded uppercase">{r.category}</span>
                      </Link>
                    )) : (
                      <div className="px-3 py-3 text-sm text-gray-500 text-center">No results found.</div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Mega menus ── */}
        <AnimatePresence>
          {activeMenu && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              onMouseLeave={() => setActiveMenu(null)}
              className="absolute left-0 right-0 top-full w-full bg-white border-b border-gray-200 shadow-xl z-40"
            >
              <div className="max-w-7xl mx-auto px-6 py-8">

                {/* WHO WE ARE */}
                {activeMenu === "who-we-are" && (
                  <div>
                    <div className="mb-5 pb-2 border-b border-gray-100">
                      <Link href="/about" onClick={() => setActiveMenu(null)}
                        className="inline-flex items-center gap-1 text-base font-bold text-gray-900 hover:text-[#1CABE2] transition-colors">
                        Who we are <ChevronRight className="w-4 h-4 text-[#1CABE2]" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-10 max-w-2xl">
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-3 pb-1 border-b border-gray-200">About DISCC</h4>
                        <ul className="space-y-2 text-[13px] text-gray-600">
                          {[
                            { label: "About Dr. Tulsi and Team", href: "/about" },
                            { label: "Location", href: "/contact" },
                            { label: "History", href: "/about#history" },
                            { label: "Impact", href: "/our-impact" },
                            { label: "Strategic Plan", href: "/our-work" },
                            { label: "Transparency and accountability", href: "/fcra" },
                          ].map((l) => (
                            <li key={l.href}>
                              <Link href={l.href} onClick={() => setActiveMenu(null)}
                                className="hover:text-[#1CABE2] hover:underline transition-colors block py-0.5">
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-3 pb-1 border-b border-gray-200">Our people</h4>
                        <ul className="space-y-2 text-[13px] text-gray-600">
                          {[
                            { label: "Executive leadership", href: "/about#leadership" },
                            { label: "Executive Board", href: "/about#board" },
                            { label: "Staff", href: "/about#staff" },
                          ].map((l) => (
                            <li key={l.href}>
                              <Link href={l.href} onClick={() => setActiveMenu(null)}
                                className="hover:text-[#1CABE2] hover:underline transition-colors block py-0.5">
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {/* WHAT WE DO */}
                {activeMenu === "what-we-do" && (
                  <div>
                    <div className="mb-4 pb-2 border-b border-gray-100">
                      <Link href="/programs" onClick={() => setActiveMenu(null)}
                        className="inline-flex items-center gap-1 text-base font-bold text-gray-900 hover:text-[#1CABE2] transition-colors">
                        What we do <ChevronRight className="w-4 h-4 text-[#1CABE2]" />
                      </Link>
                    </div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1CABE2] mb-4">Focus Areas</p>
                    <div className="grid grid-cols-2 gap-10 max-w-2xl">
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-3 pb-1 border-b border-gray-200">Current projects</h4>
                        <ul className="space-y-2.5 text-[13px]">
                          <li><Link href="/programs/navjeevan-clinic" onClick={() => setActiveMenu(null)} className="font-medium text-gray-800 hover:text-[#1CABE2] block py-0.5">Deva Centre - (Mental health)</Link></li>
                          <li><Link href="/programs/nakuti-raghunath-school" onClick={() => setActiveMenu(null)} className="font-medium text-gray-800 hover:text-[#1CABE2] block py-0.5">Annapurna Centre (Livelihood)</Link></li>
                          <li><Link href="/programs/ambedkar-school" onClick={() => setActiveMenu(null)} className="font-medium text-gray-800 hover:text-[#1CABE2] block py-0.5">Child Education Program (CEP) (Education)</Link></li>
                          <li><Link href="/programs" onClick={() => setActiveMenu(null)} className="font-medium text-gray-800 hover:text-[#1CABE2] block py-0.5">Helpline (Emergency)</Link></li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-3 pb-1 border-b border-gray-200">Past projects</h4>
                        <ul className="space-y-2.5 text-[13px] text-gray-600">
                          {[
                            { label: "Gangotri School", href: "/programs/gangotri-centre" },
                            { label: "Ambedkar School", href: "/programs/ambedkar-school" },
                            { label: "Navjeevan (Leprosy)", href: "/programs/navjeevan-clinic" },
                            { label: "Nakuti Raghunath Puri School", href: "/programs/nakuti-raghunath-school" },
                          ].map((l) => (
                            <li key={l.href}><Link href={l.href} onClick={() => setActiveMenu(null)} className="hover:text-[#1CABE2] hover:underline block py-0.5">{l.label}</Link></li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {/* RESEARCH AND REPORTS */}
                {activeMenu === "research-and-reports" && (
                  <div>
                    <div className="mb-5 pb-2 border-b border-gray-100">
                      <Link href="/knowledge" onClick={() => setActiveMenu(null)}
                        className="inline-flex items-center gap-1 text-base font-bold text-gray-900 hover:text-[#1CABE2] transition-colors">
                        Research and reports <ChevronRight className="w-4 h-4 text-[#1CABE2]" />
                      </Link>
                    </div>
                    <div className="max-w-xs">
                      <Link href="/knowledge" onClick={() => setActiveMenu(null)}
                        className="text-sm font-bold text-gray-800 hover:text-[#1CABE2] hover:underline block py-1">
                        Research and knowledge
                      </Link>
                    </div>
                  </div>
                )}

                {/* STORIES AND IMPACT */}
                {activeMenu === "stories-and-impact" && (
                  <div>
                    <div className="mb-5 pb-2 border-b border-gray-100">
                      <Link href="/stories" onClick={() => setActiveMenu(null)}
                        className="inline-flex items-center gap-1 text-base font-bold text-gray-900 hover:text-[#1CABE2] transition-colors">
                        Stories and impact <ChevronRight className="w-4 h-4 text-[#1CABE2]" />
                      </Link>
                    </div>
                    <div className="max-w-xs">
                      <ul className="space-y-2.5 text-[13px] text-gray-700">
                        <li><Link href="/stories" onClick={() => setActiveMenu(null)} className="font-medium hover:text-[#1CABE2] hover:underline block py-0.5">Success Stories</Link></li>
                        <li><Link href="/our-impact" onClick={() => setActiveMenu(null)} className="font-medium hover:text-[#1CABE2] hover:underline block py-0.5">Impact</Link></li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* LATEST EVENTS */}
                {activeMenu === "latest-events" && (
                  <div>
                    <div className="mb-5 pb-2 border-b border-gray-100">
                      <Link href="/events" onClick={() => setActiveMenu(null)}
                        className="inline-flex items-center gap-1 text-base font-bold text-gray-900 hover:text-[#1CABE2] transition-colors">
                        Latest events <ChevronRight className="w-4 h-4 text-[#1CABE2]" />
                      </Link>
                    </div>
                    <div className="max-w-xs">
                      <Link href="/events" onClick={() => setActiveMenu(null)}
                        className="text-sm font-bold text-gray-800 hover:text-[#1CABE2] hover:underline block py-1">
                        View all latest events
                      </Link>
                    </div>
                  </div>
                )}

                {/* TAKE ACTION */}
                {activeMenu === "take-action" && (
                  <div>
                    <div className="mb-5 pb-2 border-b border-gray-100">
                      <Link href="/get-involved" onClick={() => setActiveMenu(null)}
                        className="inline-flex items-center gap-1 text-base font-bold text-gray-900 hover:text-[#1CABE2] transition-colors">
                        Take action <ChevronRight className="w-4 h-4 text-[#1CABE2]" />
                      </Link>
                    </div>
                    <div className="max-w-xs">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-3 pb-1 border-b border-gray-200">Get involved</h4>
                      <ul className="space-y-2 text-[13px] text-gray-600">
                        <li><Link href="/donate" onClick={() => setActiveMenu(null)} className="font-bold text-orange-600 hover:underline block py-0.5">Donate</Link></li>
                        <li><Link href="/contact?type=partner" onClick={() => setActiveMenu(null)} className="hover:text-[#1CABE2] hover:underline block py-0.5">Partner with us</Link></li>
                        <li>
                          <button onClick={() => { setActiveMenu(null); setSubscribeModalOpen(true); }}
                            className="text-left hover:text-[#1CABE2] hover:underline block py-0.5 w-full cursor-pointer text-[13px] text-gray-600">
                            Subscribe
                          </button>
                        </li>
                        <li><Link href="/get-involved#volunteer" onClick={() => setActiveMenu(null)} className="hover:text-[#1CABE2] hover:underline block py-0.5">Volunteer</Link></li>
                        <li><Link href="/contact#careers" onClick={() => setActiveMenu(null)} className="hover:text-[#1CABE2] hover:underline block py-0.5">Work with us</Link></li>
                      </ul>
                    </div>
                  </div>
                )}

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          MOBILE DRAWER
          ═══════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden bg-white border-b border-gray-200 shadow-xl overflow-y-auto max-h-[80vh]"
          >
            <div className="p-4 space-y-3">
              <div className="flex gap-2 pb-3 border-b border-gray-100">
                <Link href="/events" onClick={() => setMobileOpen(false)}
                  className="flex-1 py-2 text-center border-2 border-black text-black text-xs font-bold rounded">
                  Press and Media
                </Link>
                <Link href="/donate" onClick={() => setMobileOpen(false)}
                  className="flex-1 py-2 text-center bg-black text-white text-xs font-bold rounded">
                  Donate
                </Link>
              </div>

              {NAV_ITEMS.map(({ key, label }) => (
                <div key={key} className="border-b border-gray-100 pb-2">
                  <button
                    onClick={() => setMobileExpanded((v) => v === key ? null : key)}
                    className="w-full flex items-center justify-between py-2 text-sm font-bold text-gray-900"
                  >
                    {label}
                    {mobileExpanded === key
                      ? <ChevronUp className="w-4 h-4 text-[#1CABE2]" />
                      : <ChevronDown className="w-4 h-4 text-gray-400" />}
                  </button>
                  {mobileExpanded === key && (
                    <div className="pl-3 py-2 space-y-1.5 text-xs text-gray-600 bg-gray-50 rounded mt-1">
                      {key === "who-we-are" && <>
                        <Link href="/about" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">About Dr. Tulsi and Team</Link>
                        <Link href="/contact" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Location</Link>
                        <Link href="/about#history" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">History</Link>
                        <Link href="/our-impact" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Impact</Link>
                        <Link href="/our-work" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Strategic Plan</Link>
                        <Link href="/fcra" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Transparency and accountability</Link>
                        <Link href="/about#leadership" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Executive leadership</Link>
                        <Link href="/about#board" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Executive Board</Link>
                        <Link href="/about#staff" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Staff</Link>
                      </>}
                      {key === "what-we-do" && <>
                        <Link href="/programs/navjeevan-clinic" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Deva Centre - (Mental health)</Link>
                        <Link href="/programs/nakuti-raghunath-school" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Annapurna Centre (Livelihood)</Link>
                        <Link href="/programs/ambedkar-school" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Child Education Program (CEP)</Link>
                        <Link href="/programs" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Helpline (Emergency)</Link>
                        <Link href="/programs/gangotri-centre" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Gangotri School</Link>
                        <Link href="/programs/ambedkar-school" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Ambedkar School</Link>
                        <Link href="/programs/navjeevan-clinic" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Navjeevan (Leprosy)</Link>
                        <Link href="/programs/nakuti-raghunath-school" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Nakuti Raghunath Puri School</Link>
                      </>}
                      {key === "research-and-reports" && <>
                        <Link href="/knowledge" onClick={() => setMobileOpen(false)} className="block py-0.5 font-medium text-gray-800 hover:text-[#1CABE2]">Research and knowledge</Link>
                      </>}
                      {key === "stories-and-impact" && <>
                        <Link href="/stories" onClick={() => setMobileOpen(false)} className="block py-0.5 font-medium text-gray-800 hover:text-[#1CABE2]">Success Stories</Link>
                        <Link href="/our-impact" onClick={() => setMobileOpen(false)} className="block py-0.5 font-medium text-gray-800 hover:text-[#1CABE2]">Impact</Link>
                      </>}
                      {key === "latest-events" && <>
                        <Link href="/events" onClick={() => setMobileOpen(false)} className="block py-0.5 font-medium text-gray-800 hover:text-[#1CABE2]">View all latest events</Link>
                      </>}
                      {key === "take-action" && <>
                        <Link href="/donate" onClick={() => setMobileOpen(false)} className="block py-0.5 font-bold text-orange-600">Donate</Link>
                        <Link href="/contact?type=partner" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Partner with us</Link>
                        <button onClick={() => { setMobileOpen(false); setSubscribeModalOpen(true); }} className="block py-0.5 w-full text-left hover:text-[#1CABE2] cursor-pointer">Subscribe</button>
                        <Link href="/get-involved#volunteer" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Volunteer</Link>
                        <Link href="/contact#careers" onClick={() => setMobileOpen(false)} className="block py-0.5 hover:text-[#1CABE2]">Work with us</Link>
                      </>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════════════════════════════════════════════════════════════
          SUBSCRIBE MODAL
          ═══════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {subscribeModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded p-6 sm:p-8 max-w-md w-full shadow-2xl relative"
            >
              <button onClick={() => setSubscribeModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700">
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 mb-3">
                <Mail className="w-5 h-5 text-[#1CABE2]" />
                <h3 className="text-lg font-bold text-gray-900">Subscribe to DISCC Updates</h3>
              </div>
              <p className="text-xs text-gray-500 mb-4">
                Receive quarterly updates on child education, mental health, and humanitarian impact in Varanasi.
              </p>
              {subscribed ? (
                <div className="p-3 bg-green-50 text-green-700 rounded text-xs font-semibold flex items-center gap-2">
                  <Check className="w-4 h-4" /> Thank you for subscribing!
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); if (emailInput.trim()) { setSubscribed(true); setTimeout(() => { setSubscribeModalOpen(false); setSubscribed(false); setEmailInput(""); }, 2000); } }} className="space-y-3">
                  <input
                    type="email" required value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Your email address"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#1CABE2]"
                  />
                  <div className="flex items-center justify-end gap-2">
                    <button type="button" onClick={() => setSubscribeModalOpen(false)} className="px-3 py-1.5 text-xs text-gray-600 hover:text-gray-900 cursor-pointer">Cancel</button>
                    <button type="submit" className="px-4 py-1.5 text-xs font-bold text-white bg-[#1CABE2] hover:bg-[#1498ca] rounded transition-colors cursor-pointer">Subscribe</button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
