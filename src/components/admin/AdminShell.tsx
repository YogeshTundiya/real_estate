"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Building2,
  CalendarCheck,
  CornerDownLeft,
  Download,
  Images,
  LayoutGrid,
  LogOut,
  Menu,
  MessageCircle,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
  Search,
  Settings2,
  Users,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";
import type { AdminSession } from "@/lib/admin-auth";

export type AdminTabKey =
  | "overview"
  | "leads"
  | "projects"
  | "inventory"
  | "visits"
  | "whatsapp"
  | "team"
  | "analytics"
  | "media"
  | "settings";

interface NavItem {
  key: AdminTabKey;
  label: string;
  hint: string;
  icon: LucideIcon;
}

const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Workspace",
    items: [
      { key: "overview", label: "Overview", hint: "Pipeline at a glance", icon: LayoutGrid },
      { key: "leads", label: "Leads", hint: "Every enquiry, scored and assigned", icon: Users },
      { key: "visits", label: "Site Visits", hint: "Requests, confirmations and outcomes", icon: CalendarCheck },
    ],
  },
  {
    title: "Property",
    items: [
      { key: "projects", label: "Projects", hint: "Developments and their status", icon: Building2 },
      { key: "inventory", label: "Inventory", hint: "Unit availability and pricing status", icon: Package },
      { key: "media", label: "Media & Brochures", hint: "Documents and visual assets", icon: Images },
    ],
  },
  {
    title: "Engage",
    items: [
      { key: "whatsapp", label: "WhatsApp", hint: "Message audit log", icon: MessageCircle },
      { key: "team", label: "Sales Team", hint: "Advisor workload and performance", icon: UsersRound },
      { key: "analytics", label: "Analytics", hint: "Sources, demand and conversion", icon: Activity },
    ],
  },
  {
    title: "System",
    items: [
      { key: "settings", label: "Settings", hint: "Configuration and launch checklist", icon: Settings2 },
    ],
  },
];

const ALL_ITEMS = NAV_GROUPS.flatMap((g) => g.items);
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const ROLE_LABEL: Record<string, string> = {
  SUPER_ADMIN: "Super Admin",
  ADMIN: "Admin",
  SALES_MANAGER: "Sales Manager",
  SALES_REP: "Sales Representative",
};

interface AdminShellProps {
  tab: AdminTabKey;
  onTabChange: (tab: AdminTabKey) => void;
  session: AdminSession;
  badges: Partial<Record<AdminTabKey, number>>;
  loading: boolean;
  onRefresh: () => void;
  canExport: boolean;
  onSignOut: () => void;
  children: React.ReactNode;
}

export function AdminShell({
  tab,
  onTabChange,
  session,
  badges,
  loading,
  onRefresh,
  canExport,
  onSignOut,
  children,
}: AdminShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem("er_admin_rail") === "1");
    } catch {
      /* storage unavailable */
    }
  }, []);

  const toggleRail = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("er_admin_rail", next ? "1" : "0");
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const goTo = useCallback(
    (key: AdminTabKey) => {
      onTabChange(key);
      setMobileOpen(false);
      setPaletteOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [onTabChange]
  );

  const current = ALL_ITEMS.find((i) => i.key === tab) ?? ALL_ITEMS[0];
  const initials = (ROLE_LABEL[session.role] ?? session.role)
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  const sidebarBody = (rail: boolean, onNavigate: (k: AdminTabKey) => void) => (
    <div className="h-full flex flex-col">
      {/* Brand */}
      <div className={`flex items-center ${rail ? "justify-center" : "gap-3 px-2"} h-16 shrink-0`}>
        <Link
          href="/admin"
          aria-label="Eternal Realty CRM"
          className="w-10 h-10 rounded-xl bg-[#191919] text-[#F5F4F0] grid place-items-center font-display font-semibold text-[13px] tracking-[0.04em] shrink-0"
        >
          ER
        </Link>
        {!rail && (
          <div className="leading-tight min-w-0">
            <p className="font-display font-semibold text-[15px] tracking-[-0.01em] truncate">
              Eternal Realty
            </p>
            <p className="text-[12px] text-[#858585]">CRM Console</p>
          </div>
        )}
      </div>

      {/* Command trigger */}
      <button
        type="button"
        onClick={() => setPaletteOpen(true)}
        aria-label="Quick jump"
        className={`mt-2 mb-4 h-10 rounded-xl border border-[#E7E5E0] bg-white/70 hover:bg-white hover:border-[#D6D3CB] text-[#858585] flex items-center cursor-pointer transition-colors ${
          rail ? "justify-center" : "px-3 gap-2.5"
        }`}
      >
        <Search className="w-4 h-4 shrink-0" />
        {!rail && (
          <>
            <span className="text-[13px] flex-1 text-left">Quick jump</span>
            <kbd className="text-[11px] px-1.5 py-0.5 rounded-md border border-[#E7E5E0] bg-[#F5F4F0] font-sans">
              Ctrl K
            </kbd>
          </>
        )}
      </button>

      {/* Navigation */}
      <nav aria-label="Admin sections" className="flex-1 overflow-y-auto -mx-1 px-1 space-y-5">
        <LayoutGroup id={rail ? "rail" : "full"}>
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="space-y-1">
              {rail ? (
                <div className="mx-3 h-px bg-[#E7E5E0] mb-2" />
              ) : (
                <p className="px-3 pb-1 text-[11px] font-medium text-[#A19E96] tracking-[0.04em]">
                  {group.title}
                </p>
              )}
              {group.items.map((item) => {
                const active = tab === item.key;
                const Icon = item.icon;
                const badge = badges[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => onNavigate(item.key)}
                    aria-current={active ? "page" : undefined}
                    aria-label={item.label}
                    className={`group relative w-full h-10 rounded-xl flex items-center cursor-pointer transition-colors duration-200 ${
                      rail ? "justify-center" : "px-3 gap-3"
                    } ${active ? "text-white" : "text-[#454545] hover:text-[#191919] hover:bg-[#EDEBE5]"}`}
                  >
                    {active && (
                      <motion.span
                        layoutId="admin-active-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                        className="absolute inset-0 rounded-xl bg-[#191919] shadow-[0_6px_16px_-8px_rgba(25,25,25,0.55)]"
                      />
                    )}
                    <Icon
                      className={`relative w-[18px] h-[18px] shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                        active ? "text-[#D6B892]" : ""
                      }`}
                      strokeWidth={1.75}
                    />
                    {!rail && (
                      <span className="relative text-[14px] font-medium tracking-[-0.005em] flex-1 text-left truncate">
                        {item.label}
                      </span>
                    )}
                    {!rail && !!badge && badge > 0 && (
                      <span
                        className={`relative min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-medium grid place-items-center tabular-nums ${
                          active ? "bg-[#A88964] text-[#191919]" : "bg-[#191919] text-white"
                        }`}
                      >
                        {badge}
                      </span>
                    )}
                    {rail && !!badge && badge > 0 && (
                      <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#A88964] ring-2 ring-[#F5F4F0]" />
                    )}
                    {rail && (
                      <span className="pointer-events-none absolute left-[calc(100%+12px)] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-[#191919] text-white text-[12px] px-2.5 py-1.5 opacity-0 translate-x-[-4px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 z-50">
                        {item.label}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </LayoutGroup>
      </nav>

      {/* Account */}
      <div className="pt-3 mt-3 border-t border-[#E7E5E0] space-y-2">
        <Link
          href="/"
          className={`h-9 rounded-xl flex items-center text-[13px] text-[#858585] hover:text-[#191919] hover:bg-[#EDEBE5] transition-colors ${
            rail ? "justify-center" : "px-3 gap-2.5"
          }`}
          aria-label="Open public website"
        >
          <ArrowUpRight className="w-4 h-4" />
          {!rail && "View website"}
        </Link>
        <div
          className={`rounded-xl bg-white border border-[#ECEAE4] flex items-center ${
            rail ? "justify-center p-2" : "p-2.5 gap-3"
          }`}
        >
          <span className="w-9 h-9 rounded-full bg-[#E9DFD1] text-[#6B5636] grid place-items-center text-[12px] font-semibold shrink-0">
            {initials}
          </span>
          {!rail && (
            <div className="min-w-0 flex-1 leading-tight">
              <p className="text-[13px] font-medium truncate">
                {ROLE_LABEL[session.role] ?? session.role}
              </p>
              <p className="text-[12px] text-[#858585]">Signed in</p>
            </div>
          )}
          {!rail && (
            <button
              type="button"
              onClick={onSignOut}
              aria-label="Sign out"
              className="w-8 h-8 rounded-lg grid place-items-center text-[#858585] hover:text-[#191919] hover:bg-[#F5F4F0] cursor-pointer transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
        {rail && (
          <button
            type="button"
            onClick={onSignOut}
            aria-label="Sign out"
            className="w-full h-9 rounded-xl grid place-items-center text-[#858585] hover:text-[#191919] hover:bg-[#EDEBE5] cursor-pointer transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#191919] flex">
      {/* Desktop rail */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 84 : 272 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="hidden lg:block sticky top-0 h-screen shrink-0 border-r border-[#E7E5E0] bg-[#F5F4F0] px-3.5 pt-1 pb-4 z-30"
      >
        {sidebarBody(collapsed, goTo)}
        <button
          type="button"
          onClick={toggleRail}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-3.5 top-[72px] w-7 h-7 rounded-full bg-white border border-[#E7E5E0] shadow-sm grid place-items-center text-[#858585] hover:text-[#191919] hover:border-[#C9C5BB] cursor-pointer transition-colors"
        >
          {collapsed ? (
            <PanelLeftOpen className="w-3.5 h-3.5" />
          ) : (
            <PanelLeftClose className="w-3.5 h-3.5" />
          )}
        </button>
      </motion.aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-[#191919]/40 lg:hidden"
            />
            <motion.aside
              key="drawer"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.45, ease: EASE }}
              className="fixed inset-y-0 left-0 z-[70] w-[284px] bg-[#F5F4F0] border-r border-[#E7E5E0] px-3.5 pt-1 pb-4 lg:hidden"
            >
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="absolute right-3 top-3.5 w-8 h-8 rounded-lg grid place-items-center text-[#858585] hover:bg-[#EDEBE5] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              {sidebarBody(false, goTo)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Content column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 bg-[#F5F4F0]/85 backdrop-blur-md border-b border-[#E7E5E0]">
          <div className="px-5 md:px-8 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="lg:hidden w-10 h-10 rounded-xl border border-[#E7E5E0] bg-white grid place-items-center cursor-pointer"
              >
                <Menu className="w-4 h-4" />
              </button>
              <div className="min-w-0 leading-tight overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.key}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: EASE }}
                  >
                    <h1 className="font-display font-semibold text-[20px] md:text-[22px] tracking-[-0.025em] truncate">
                      {current.label}
                    </h1>
                    <p className="hidden sm:block text-[13px] text-[#858585] truncate">
                      {current.hint}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onRefresh}
                aria-label="Refresh data"
                className="h-10 px-3.5 rounded-xl border border-[#E7E5E0] bg-white hover:border-[#C9C5BB] text-[13px] font-medium inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
                <span className="hidden md:inline">Refresh</span>
              </button>
              {canExport && (
                <a
                  href="/api/leads/export"
                  className="h-10 px-3.5 rounded-xl bg-[#191919] hover:bg-[#353535] text-white text-[13px] font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span className="hidden md:inline">Export CSV</span>
                </a>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 px-5 md:px-8 py-7 md:py-9">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="max-w-[1480px] mx-auto"
          >
            {children}
          </motion.div>
        </main>
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelect={goTo}
        current={tab}
      />
    </div>
  );
}

function CommandPalette({
  open,
  onClose,
  onSelect,
  current,
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (key: AdminTabKey) => void;
  current: AdminTabKey;
}) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ITEMS.filter(
      (i) => !q || i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    setIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setIndex((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setIndex((i) => Math.max(i - 1, 0));
      }
      if (e.key === "Enter" && results[index]) {
        e.preventDefault();
        onSelect(results[index].key);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, results, index, onClose, onSelect]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-[#191919]/35 backdrop-blur-[2px] flex items-start justify-center px-4 pt-[14vh]"
        >
          <motion.div
            role="dialog"
            aria-label="Quick jump"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[520px] rounded-2xl bg-white border border-[#E7E5E0] shadow-[0_30px_80px_-30px_rgba(25,25,25,0.45)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 h-14 border-b border-[#EFEDE8]">
              <Search className="w-4 h-4 text-[#858585]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section"
                className="flex-1 bg-transparent text-[15px] outline-none placeholder:text-[#A19E96]"
              />
              <kbd className="text-[11px] px-1.5 py-0.5 rounded-md border border-[#E7E5E0] bg-[#F5F4F0] text-[#858585]">
                Esc
              </kbd>
            </div>
            <ul className="max-h-[340px] overflow-y-auto p-2">
              {results.length === 0 && (
                <li className="px-3 py-8 text-center text-[13px] text-[#858585]">
                  No section matches.
                </li>
              )}
              {results.map((item, i) => {
                const Icon = item.icon;
                const selected = i === index;
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      onMouseEnter={() => setIndex(i)}
                      onClick={() => onSelect(item.key)}
                      className={`w-full flex items-center gap-3 px-3 h-12 rounded-xl text-left cursor-pointer transition-colors ${
                        selected ? "bg-[#F5F4F0]" : ""
                      }`}
                    >
                      <span className="w-8 h-8 rounded-lg bg-white border border-[#ECEAE4] grid place-items-center">
                        <Icon className="w-4 h-4" strokeWidth={1.75} />
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-[14px] font-medium truncate">
                          {item.label}
                        </span>
                        <span className="block text-[12px] text-[#858585] truncate">
                          {item.hint}
                        </span>
                      </span>
                      {current === item.key && (
                        <span className="text-[11px] text-[#A88964]">Current</span>
                      )}
                      {selected && <CornerDownLeft className="w-3.5 h-3.5 text-[#858585]" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
