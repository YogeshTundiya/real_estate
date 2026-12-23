"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { AdminShell } from "./AdminShell";
import {
  ArrowLeft,
  Calendar,
  Download,
  List,
  Lock,
  LogOut,
  MessageSquare,
  RefreshCw,
  Search,
  Shield,
  X,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  LEAD_STATUSES,
  SALES_REPS,
  type DocumentRecord,
  type InventoryUnit,
  type LeadRecord,
  type LeadStatus,
  type SiteVisitRecord,
  type UnitStatus,
  type VisitStatus,
  type WhatsAppLogRecord,
} from "@/lib/types";
import type { AdminRole, AdminSession } from "@/lib/admin-auth";
import { LEAD_SCORE_RULES } from "@/lib/lead-engine";
import { COMPANY_INFO } from "@/data/prayag-elysium";
import { formatDateTime, formatPhoneDisplay } from "@/lib/utils";

interface OverviewData {
  session: AdminSession;
  whatsappConfigured: boolean;
  metrics: {
    totalEnquiries: number;
    newEnquiries: number;
    qualifiedLeads: number;
    visitRequests: number;
    confirmedVisits: number;
    bookings: number;
    conversionRate: number;
  };
  sources: { name: string; count: number }[];
  configurations: { name: string; count: number }[];
  statusDistribution: { name: string; count: number }[];
  repPerformance: {
    rep: string;
    total: number;
    highPriority: number;
    booked: number;
  }[];
  leads: LeadRecord[];
  visits: SiteVisitRecord[];
  inventory: InventoryUnit[];
  documents: DocumentRecord[];
  whatsappLogs: WhatsAppLogRecord[];
}

type AdminTab =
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

const DEMO_CODE = "eternal-admin-2026";

export function AdminDashboardClient() {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [passcode, setPasscode] = useState("");
  const [selectedRole, setSelectedRole] = useState<AdminRole>("SUPER_ADMIN");
  const [authError, setAuthError] = useState("");
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const [tab, setTab] = useState<AdminTab>("overview");
  const [visitView, setVisitView] = useState<"list" | "calendar">("list");
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");
  const [activeLead, setActiveLead] = useState<LeadRecord | null>(null);
  const [newNote, setNewNote] = useState("");

  const fetchOverview = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      if (res.status === 401) {
        setSession(null);
        return;
      }
      if (res.ok) {
        const json = (await res.json()) as OverviewData;
        setData(json);
        setSession(json.session);
        setActiveLead((prev) =>
          prev ? json.leads.find((l) => l.id === prev.id) ?? null : null
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/session", { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          setSession(json.session);
        }
      } finally {
        setCheckingSession(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (session) fetchOverview();
  }, [session, fetchOverview]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/admin/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passcode, role: selectedRole }),
    });
    const json = await res.json();
    if (!res.ok) {
      setAuthError(json.error || `Invalid passcode. Demo key: ${DEMO_CODE}`);
    } else {
      setSession(json.session);
      setPasscode("");
    }
  };

  const handleSignOut = async () => {
    await fetch("/api/admin/session", { method: "DELETE" });
    setSession(null);
    setData(null);
  };

  const handleUpdateLead = async (
    id: string,
    payload: { status?: LeadStatus; assignedRep?: string; newNote?: string }
  ) => {
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setNewNote("");
      await fetchOverview();
    }
  };

  const handleUpdateVisit = async (id: string, status: VisitStatus) => {
    const res = await fetch(`/api/visits/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) await fetchOverview();
  };

  const handleUpdateUnit = async (id: string, status: UnitStatus) => {
    setActionMessage(null);
    const res = await fetch("/api/inventory", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (!res.ok) {
      const err = await res.json();
      setActionMessage(err.error || "Permission denied.");
      return;
    }
    await fetchOverview();
  };

  const visitsByDate = useMemo(() => {
    const map = new Map<string, SiteVisitRecord[]>();
    for (const v of data?.visits ?? []) {
      const arr = map.get(v.requestedDate) ?? [];
      arr.push(v);
      map.set(v.requestedDate, arr);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [data?.visits]);

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#F5F4F0] flex items-center justify-center text-xs uppercase tracking-[0.14em] text-[#858585]">
        Verifying Session...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-[#F5F4F0] text-[#191919] flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-[#FFFFFF] border border-[#ECEAE4] rounded-3xl shadow-[0_40px_90px_-50px_rgba(25,25,25,0.35)] p-8 sm:p-10 space-y-8">
          <div className="space-y-2.5">
            <span className="w-11 h-11 rounded-xl bg-[#191919] grid place-items-center"><Lock className="w-5 h-5 text-[#D6B892]" /></span>
            <h1 className="font-display text-3xl tracking-[-0.025em]">
              Eternal Realty CRM
            </h1>
            <p className="text-sm text-[#454545] leading-relaxed">
              Server-authenticated administration console for Prayag Elysium
              leads, site visits, inventory, and WhatsApp audit logs.
            </p>
          </div>

          <form onSubmit={handleSignIn} className="space-y-5">
            <div>
              <label
                htmlFor="admin-role"
                className="block text-[12px] font-medium text-[#858585] mb-2"
              >
                Role Context
              </label>
              <select
                id="admin-role"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value as AdminRole)}
                className="w-full bg-[#F5F4F0] border border-[#E7E5E0] rounded-xl px-3.5 h-11 text-sm focus:border-[#191919] focus:outline-none transition-colors"
              >
                <option value="SUPER_ADMIN">Super Admin (Full Access)</option>
                <option value="ADMIN">Admin (Inventory + Export)</option>
                <option value="SALES_MANAGER">Sales Manager (Leads + Export)</option>
                <option value="SALES_REP">Sales Representative (No CSV/Inventory Edit)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="admin-pass"
                className="block text-[12px] font-medium text-[#858585] mb-2"
              >
                Access Passcode
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="w-full border border-[#E7E5E0] rounded-xl px-3.5 h-11 focus:border-[#191919] text-sm bg-transparent focus:outline-none transition-colors"
              />
            </div>

            {authError && <p className="text-xs text-[#9B2C2C]">{authError}</p>}

            <button
              type="submit"
              className="w-full h-11 rounded-xl bg-[#191919] text-[#FFFFFF] text-sm font-medium hover:bg-[#353535] cursor-pointer transition-colors"
            >
              Sign In
            </button>
          </form>

          <div className="pt-4 border-t border-[#E7E5E0] flex items-center justify-between text-xs text-[#858585]">
            <span>
              Local demo key: <code className="text-[#191919] font-medium">{DEMO_CODE}</code>
            </span>
            <Link href="/" className="hover:text-[#191919]">
              ← Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const canExport =
    session.role === "SUPER_ADMIN" ||
    session.role === "ADMIN" ||
    session.role === "SALES_MANAGER";

  const filteredLeads = (data?.leads ?? []).filter((lead) => {
    const matchStatus = statusFilter === "All" || lead.status === statusFilter;
    const matchPriority = priorityFilter === "All" || lead.priority === priorityFilter;
    const matchSource = sourceFilter === "All" || lead.source === sourceFilter;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      lead.fullName.toLowerCase().includes(q) ||
      lead.mobile.includes(q) ||
      (lead.configuration ?? "").toLowerCase().includes(q) ||
      lead.source.toLowerCase().includes(q);
    return matchStatus && matchPriority && matchSource && matchQ;
  });

  return (
    <AdminShell
      tab={tab}
      onTabChange={setTab}
      session={session}
      badges={{
        leads: data?.metrics.newEnquiries ?? 0,
        visits: data?.metrics.visitRequests ?? 0,
      }}
      loading={loading}
      onRefresh={fetchOverview}
      canExport={canExport}
      onSignOut={handleSignOut}
    >
      <div className="space-y-6">
        <div className="bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] px-5 py-3 text-xs text-[#454545] flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong>Demo Persistence Active:</strong> Records marked{" "}
            <span className="text-[11px] border border-[#E7E5E0] px-1.5 py-0.5 rounded-full font-medium">
              Demo
            </span>{" "}
            are local sample seeds; enquiries submitted on the website persist in{" "}
            <code>.data/eternal-realty-v2-db.json</code>.
          </span>
          <span className="text-[#858585]">Timezone: {COMPANY_INFO.timezone}</span>
        </div>

        {actionMessage && (
          <div className="bg-[#9B2C2C]/10 border border-[#9B2C2C]/30 px-4 py-3 text-xs text-[#9B2C2C]">
            {actionMessage}
          </div>
        )}

        {!data ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-24 bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {/* 1. OVERVIEW */}
            {tab === "overview" && (
              <div className="space-y-8">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                  {[
                    ["Total Leads", data.metrics.totalEnquiries],
                    ["New Leads", data.metrics.newEnquiries],
                    ["Qualified", data.metrics.qualifiedLeads],
                    ["Visit Requests", data.metrics.visitRequests],
                    ["Visit Scheduled", data.metrics.confirmedVisits],
                    ["Booked", data.metrics.bookings],
                    ["Conversion", `${data.metrics.conversionRate}%`],
                  ].map(([label, val]) => (
                    <div key={label} className="bg-white rounded-2xl border border-[#ECEAE4] p-5 space-y-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-18px_rgba(25,25,25,0.3)]">
                      <span className="block text-[12px] text-[#858585]">
                        {label}
                      </span>
                      <span className="block font-display font-semibold text-[32px] leading-none tracking-[-0.03em] tabular-nums">
                        {val}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] p-6 space-y-4">
                    <h2 className="font-display text-lg">Lead Source Distribution</h2>
                    <div className="h-[250px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data.sources}>
                          <CartesianGrid vertical={false} stroke="#EFEDE8" />
                          <XAxis
                            dataKey="name"
                            tick={{ fontSize: 11, fill: "#858585" }}
                            tickLine={false}
                            axisLine={false}
                            interval={0}
                            height={36}
                          />
                          <YAxis
                            allowDecimals={false}
                            tick={{ fontSize: 11, fill: "#858585" }}
                            tickLine={false}
                            axisLine={false}
                            width={28}
                          />
                          <Tooltip
                            cursor={{ fill: "rgba(25,25,25,0.04)" }}
                            contentStyle={{
                              borderRadius: 12,
                              border: "1px solid #E7E5E0",
                              boxShadow: "0 12px 30px -16px rgba(25,25,25,0.35)",
                              fontSize: 12,
                            }}
                          />
                          <Bar
                            dataKey="count"
                            fill="#191919"
                            radius={[8, 8, 0, 0]}
                            maxBarSize={44}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="font-display text-lg">High-Priority Queue</h2>
                      <button
                        type="button"
                        onClick={() => {
                          setPriorityFilter("High");
                          setTab("leads");
                        }}
                        className="text-xs uppercase tracking-[0.08em] text-[#A88964] cursor-pointer"
                      >
                        View All →
                      </button>
                    </div>
                    <div className="divide-y divide-[#E7E5E0]">
                      {data.leads
                        .filter((l) => l.priority === "High")
                        .slice(0, 4)
                        .map((lead) => (
                          <button
                            key={lead.id}
                            type="button"
                            onClick={() => setActiveLead(lead)}
                            className="w-full py-3.5 flex items-center justify-between text-left hover:bg-[#F5F4F0]/60 px-2 cursor-pointer"
                          >
                            <div>
                              <p className="text-sm font-medium">{lead.fullName}</p>
                              <p className="text-xs text-[#858585]">
                                {lead.configuration || "General"} · {lead.source}
                              </p>
                            </div>
                            <span className="text-xs font-medium tabular-nums">
                              Score {lead.score}
                            </span>
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. LEADS */}
            {tab === "leads" && (
              <div className="space-y-5">
                <div className="flex flex-col lg:flex-row gap-3 justify-between">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-[#858585] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search name, phone, source, config..."
                      className="w-full bg-[#FFFFFF] border border-[#E7E5E0] rounded-xl pl-9 pr-4 h-10 text-sm focus:border-[#191919] focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="bg-[#FFFFFF] border border-[#E7E5E0] rounded-xl px-3 h-10 text-xs"
                    >
                      <option value="All">All Statuses</option>
                      {LEAD_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <select
                      value={priorityFilter}
                      onChange={(e) => setPriorityFilter(e.target.value)}
                      className="bg-[#FFFFFF] border border-[#E7E5E0] rounded-xl px-3 h-10 text-xs"
                    >
                      <option value="All">All Priorities</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                    <select
                      value={sourceFilter}
                      onChange={(e) => setSourceFilter(e.target.value)}
                      className="bg-[#FFFFFF] border border-[#E7E5E0] rounded-xl px-3 h-10 text-xs"
                    >
                      <option value="All">All Sources</option>
                      {data.sources.map((s) => (
                        <option key={s.name} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] overflow-x-auto">
                  <table className="w-full text-sm text-left min-w-[860px]">
                    <thead className="border-b border-[#E7E5E0] text-[12px] font-medium text-[#858585]">
                      <tr>
                        <th className="py-3.5 px-4">Prospect</th>
                        <th className="py-3.5 px-4">Configuration</th>
                        <th className="py-3.5 px-4">Source</th>
                        <th className="py-3.5 px-4">Score</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-4">Assigned</th>
                        <th className="py-3.5 px-4">Created</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E7E5E0]">
                      {filteredLeads.map((lead) => (
                        <tr
                          key={lead.id}
                          onClick={() => setActiveLead(lead)}
                          className="hover:bg-[#F5F4F0] cursor-pointer transition-colors"
                        >
                          <td className="py-4 px-4">
                            <p className="font-medium flex items-center gap-2">
                              {lead.fullName}
                              {lead.isDemo && (
                                <span className="text-[11px] px-1.5 py-0.5 border border-[#E7E5E0] text-[#858585] rounded-full font-medium">
                                  Demo
                                </span>
                              )}
                              {lead.possibleDuplicate && (
                                <span className="text-[9px] uppercase px-1.5 py-0.5 border border-[#A88964] text-[#A88964]">
                                  Dup
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-[#858585] tabular-nums">
                              {formatPhoneDisplay(lead.mobile)}
                            </p>
                          </td>
                          <td className="py-4 px-4 text-xs">
                            {lead.configuration || "—"}
                          </td>
                          <td className="py-4 px-4 text-xs">{lead.source}</td>
                          <td className="py-4 px-4 text-xs tabular-nums">
                            <span className="font-medium">{lead.priority}</span> ·{" "}
                            {lead.score}
                          </td>
                          <td className="py-4 px-4 text-xs">{lead.status}</td>
                          <td className="py-4 px-4 text-xs">{lead.assignedRep}</td>
                          <td className="py-4 px-4 text-xs text-[#858585] tabular-nums">
                            {formatDateTime(lead.createdAt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 3. PROJECTS */}
            {tab === "projects" && (
              <div className="bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] p-6 md:p-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E7E5E0] pb-6">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.12em] text-[#A88964]">
                      Published Flagship
                    </span>
                    <h2 className="font-display text-3xl mt-1">Prayag Elysium</h2>
                    <p className="text-sm text-[#454545] mt-1">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                  <Link
                    href="/projects/prayag-elysium"
                    className="px-4 h-9 inline-flex items-center border border-[#191919] text-xs uppercase tracking-[0.08em]"
                  >
                    View Live Page
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                  <div className="p-4 bg-[#F5F4F0] space-y-1">
                    <span className="uppercase tracking-[0.1em] text-[#858585]">
                      Configurations
                    </span>
                    <p className="text-sm font-medium">
                      1 BHK, 2 BHK, 3 BHK &amp; Commercial Shops
                    </p>
                  </div>
                  <div className="p-4 bg-[#F5F4F0] space-y-1">
                    <span className="uppercase tracking-[0.1em] text-[#858585]">
                      RERA Disclosure
                    </span>
                    <p className="text-sm font-medium">
                      RERA Registered (Number pending upload)
                    </p>
                  </div>
                  <div className="p-4 bg-[#F5F4F0] space-y-1">
                    <span className="uppercase tracking-[0.1em] text-[#858585]">
                      Multi-Project Architecture
                    </span>
                    <p className="text-sm font-medium">
                      Ready for future developments via Prisma Project model
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 4. INVENTORY */}
            {tab === "inventory" && (
              <div className="bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] overflow-x-auto">
                <table className="w-full text-sm text-left min-w-[720px]">
                  <thead className="border-b border-[#E7E5E0] text-[12px] font-medium text-[#858585]">
                    <tr>
                      <th className="py-3.5 px-4">Configuration</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4">Pricing Policy</th>
                      <th className="py-3.5 px-4">Public Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7E5E0]">
                    {data.inventory.map((u) => (
                      <tr key={u.id}>
                        <td className="py-4 px-4 font-medium">{u.name}</td>
                        <td className="py-4 px-4 text-xs">{u.category}</td>
                        <td className="py-4 px-4 text-xs text-[#858585]">
                          {u.priceLabel}
                        </td>
                        <td className="py-4 px-4">
                          <select
                            value={u.status}
                            onChange={(e) =>
                              handleUpdateUnit(u.id, e.target.value as UnitStatus)
                            }
                            className="bg-[#F5F4F0] border border-[#E7E5E0] rounded-lg px-3 py-1.5 text-xs"
                          >
                            <option value="Enquire">Enquire</option>
                            <option value="Available">Available</option>
                            <option value="Limited">Limited</option>
                            <option value="Reserved">Reserved</option>
                            <option value="Sold">Sold</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* 5. SITE VISITS (List + Calendar Date Group View) */}
            {tab === "visits" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-[#454545]">
                    Requests remain unconfirmed until explicitly confirmed by the
                    sales desk.
                  </p>
                  <div className="inline-flex border border-[#E7E5E0] bg-[#FFFFFF] rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setVisitView("list")}
                      className={`px-3 h-9 inline-flex items-center gap-1.5 text-xs uppercase cursor-pointer ${
                        visitView === "list" ? "bg-[#191919] text-[#FFFFFF]" : ""
                      }`}
                    >
                      <List className="w-3.5 h-3.5" /> List
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisitView("calendar")}
                      className={`px-3 h-9 inline-flex items-center gap-1.5 text-xs uppercase cursor-pointer ${
                        visitView === "calendar"
                          ? "bg-[#191919] text-[#FFFFFF]"
                          : ""
                      }`}
                    >
                      <Calendar className="w-3.5 h-3.5" /> Calendar
                    </button>
                  </div>
                </div>

                {visitView === "list" ? (
                  <div className="bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] overflow-x-auto">
                    <table className="w-full text-sm text-left min-w-[760px]">
                      <thead className="border-b border-[#E7E5E0] text-[12px] font-medium text-[#858585]">
                        <tr>
                          <th className="py-3.5 px-4">Visitor</th>
                          <th className="py-3.5 px-4">Requested Slot</th>
                          <th className="py-3.5 px-4">Status</th>
                          <th className="py-3.5 px-4">Assigned</th>
                          <th className="py-3.5 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E7E5E0]">
                        {data.visits.map((v) => (
                          <tr key={v.id}>
                            <td className="py-4 px-4">
                              <p className="font-medium">{v.fullName}</p>
                              <p className="text-xs text-[#858585] tabular-nums">
                                {formatPhoneDisplay(v.mobile)} ·{" "}
                                {v.configuration || "General"}
                              </p>
                            </td>
                            <td className="py-4 px-4 text-xs tabular-nums">
                              {v.requestedDate} · {v.timeSlot}
                            </td>
                            <td className="py-4 px-4 text-xs font-medium">
                              {v.status}
                            </td>
                            <td className="py-4 px-4 text-xs">{v.assignedRep}</td>
                            <td className="py-4 px-4 text-right space-x-2">
                              {v.status === "Requested" && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleUpdateVisit(v.id, "Confirmed")
                                  }
                                  className="px-3 py-1.5 bg-[#191919] text-[#FFFFFF] text-[10px] uppercase tracking-[0.08em] cursor-pointer"
                                >
                                  Confirm
                                </button>
                              )}
                              {v.status === "Confirmed" && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleUpdateVisit(v.id, "Completed")
                                  }
                                  className="px-3 py-1.5 bg-[#191919] text-[#FFFFFF] text-[10px] uppercase tracking-[0.08em] cursor-pointer"
                                >
                                  Complete
                                </button>
                              )}
                              {v.status !== "Cancelled" &&
                                v.status !== "Completed" && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleUpdateVisit(v.id, "Cancelled")
                                    }
                                    className="px-3 py-1.5 border border-[#E7E5E0] text-[12px] cursor-pointer hover:border-[#191919] rounded-lg font-medium"
                                  >
                                    Cancel
                                  </button>
                                )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {visitsByDate.map(([date, items]) => (
                      <div
                        key={date}
                        className="bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] p-5 space-y-4"
                      >
                        <div className="flex items-center justify-between border-b border-[#E7E5E0] pb-3">
                          <span className="font-display text-lg tabular-nums">
                            {date}
                          </span>
                          <span className="text-xs text-[#858585]">
                            {items.length} appointment(s)
                          </span>
                        </div>
                        <div className="space-y-3">
                          {items.map((v) => (
                            <div
                              key={v.id}
                              className="p-3 bg-[#F5F4F0] text-xs space-y-1"
                            >
                              <div className="flex justify-between font-medium">
                                <span>{v.fullName}</span>
                                <span className="text-[#A88964]">{v.status}</span>
                              </div>
                              <p className="text-[#454545] tabular-nums">
                                {v.timeSlot}
                              </p>
                              <p className="text-[#858585]">
                                {v.configuration || "General"} · {v.assignedRep}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 6. WHATSAPP AUTOMATION */}
            {tab === "whatsapp" && (
              <div className="space-y-4">
                <div className="bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] p-5 flex flex-wrap items-center justify-between gap-4 text-xs">
                  <div>
                    <p className="font-medium text-sm">
                      Meta WhatsApp Cloud API Adapter
                    </p>
                    <p className="text-[#454545] mt-0.5">
                      {data.whatsappConfigured
                        ? "Live Meta Cloud API credentials detected."
                        : "Credentials not configured — running in honest Demo Log mode (no real messages sent)."}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 border border-[#E7E5E0] rounded-full font-medium">
                    {data.whatsappConfigured ? "Connected" : "Awaiting Credentials"}
                  </span>
                </div>

                <div className="bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] divide-y divide-[#E7E5E0]">
                  {data.whatsappLogs.map((log) => (
                    <div
                      key={log.id}
                      className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                    >
                      <div className="flex items-start gap-3">
                        <MessageSquare className="w-4 h-4 text-[#A88964] mt-1 shrink-0" />
                        <div>
                          <p className="text-sm font-medium">
                            {log.template} ·{" "}
                            <span className="text-xs text-[#858585] tabular-nums">
                              {formatPhoneDisplay(log.mobile)}
                            </span>
                          </p>
                          <p className="text-xs text-[#454545] mt-1">
                            {log.summary}
                          </p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[11px] px-2 py-0.5 border border-[#E7E5E0] text-[#858585] rounded-full font-medium">
                          {log.status}
                        </span>
                        <p className="text-[11px] text-[#858585] mt-1 tabular-nums">
                          {formatDateTime(log.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 7. SALES TEAM */}
            {tab === "team" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.repPerformance.map((rep) => (
                  <div
                    key={rep.rep}
                    className="bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h2 className="font-display text-2xl">{rep.rep}</h2>
                      <span className="text-[11px] px-2 py-0.5 border border-[#E7E5E0] text-[#858585] rounded-full font-medium">
                        Active Desk
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 border-t border-[#E7E5E0] pt-4 text-xs tabular-nums">
                      <div>
                        <span className="text-[#858585] block">Assigned</span>
                        <span className="font-display text-2xl">{rep.total}</span>
                      </div>
                      <div>
                        <span className="text-[#858585] block">High Priority</span>
                        <span className="font-display text-2xl">
                          {rep.highPriority}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#858585] block">Booked</span>
                        <span className="font-display text-2xl">{rep.booked}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 8. ANALYTICS */}
            {tab === "analytics" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] p-6 space-y-4">
                  <h2 className="font-display text-lg">
                    Configuration Demand
                  </h2>
                  <div className="h-[260px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data.configurations}>
                        <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Bar dataKey="count" fill="#A88964" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] p-6 space-y-4">
                  <h2 className="font-display text-lg">
                    Pipeline Status Distribution
                  </h2>
                  <div className="h-[260px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data.statusDistribution}>
                        <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Bar dataKey="count" fill="#191919" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {/* 9. MEDIA & BROCHURES */}
            {tab === "media" && (
              <div className="bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] divide-y divide-[#E7E5E0]">
                {data.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-medium text-sm">{doc.title}</p>
                      <p className="text-xs text-[#858585]">
                        {doc.kind} · {doc.configuration}
                      </p>
                    </div>
                    <span className="text-[11px] px-2.5 py-1 border border-[#E7E5E0] text-[#858585] self-start rounded-full font-medium">
                      {doc.status}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* 10. SETTINGS */}
            {tab === "settings" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] p-6 space-y-4">
                  <h2 className="font-display text-xl">
                    Configurable Lead Scoring Rules
                  </h2>
                  <div className="divide-y divide-[#E7E5E0] text-sm">
                    {Object.entries(LEAD_SCORE_RULES).map(([rule, pts]) => (
                      <div key={rule} className="py-3 flex justify-between">
                        <span className="text-[#454545]">{rule}</span>
                        <span className="font-medium tabular-nums">+{pts}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#FFFFFF] border border-[#ECEAE4] rounded-2xl shadow-[0_1px_2px_rgba(25,25,25,0.03)] p-6 space-y-4 text-sm">
                  <h2 className="font-display text-xl">
                    Production Readiness Checklist
                  </h2>
                  <ul className="space-y-2.5 text-xs text-[#454545]">
                    <li>· Provision PostgreSQL <code>DATABASE_URL</code> &amp; run Prisma migrations</li>
                    <li>· Supply official GujRERA registration number</li>
                    <li>· Upload sanctioned floor plan PDFs, brochure &amp; cost sheets</li>
                    <li>· Replace illustrative concept images in <code>public/images/</code></li>
                    <li>· Configure Meta WhatsApp Cloud API token &amp; approved templates</li>
                  </ul>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Slide-Over Lead Detail Drawer */}
      <AnimatePresence>
        {activeLead && (
        <motion.div
          key="lead-drawer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] bg-[#191919]/40 backdrop-blur-[2px] flex justify-end"
          onClick={() => setActiveLead(null)}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg bg-[#FFFFFF] h-full overflow-y-auto p-6 sm:p-8 space-y-6 border-l border-[#E7E5E0] shadow-[-30px_0_80px_-40px_rgba(25,25,25,0.4)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E7E5E0] pb-5">
              <div>
                <h2 className="font-display text-2xl">{activeLead.fullName}</h2>
                <p className="text-xs text-[#858585] mt-1 tabular-nums">
                  {formatPhoneDisplay(activeLead.mobile)} · {activeLead.source}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveLead(null)}
                aria-label="Close lead details"
                className="p-1.5 cursor-pointer text-[#858585] hover:text-[#191919]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block uppercase tracking-[0.1em] text-[#858585] mb-1.5">
                  Status
                </label>
                <select
                  value={activeLead.status}
                  onChange={(e) =>
                    handleUpdateLead(activeLead.id, {
                      status: e.target.value as LeadStatus,
                    })
                  }
                  className="w-full bg-[#F5F4F0] border border-[#E7E5E0] rounded-lg px-3 py-2"
                >
                  {LEAD_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block uppercase tracking-[0.1em] text-[#858585] mb-1.5">
                  Assigned Advisor
                </label>
                <select
                  value={activeLead.assignedRep}
                  onChange={(e) =>
                    handleUpdateLead(activeLead.id, {
                      assignedRep: e.target.value,
                    })
                  }
                  className="w-full bg-[#F5F4F0] border border-[#E7E5E0] rounded-lg px-3 py-2"
                >
                  {SALES_REPS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-xs bg-[#F5F4F0] p-4">
              <div>
                <dt className="text-[#858585]">Configuration</dt>
                <dd className="font-medium mt-0.5">
                  {activeLead.configuration || "Unspecified"}
                </dd>
              </div>
              <div>
                <dt className="text-[#858585]">Budget</dt>
                <dd className="font-medium mt-0.5">
                  {activeLead.budgetRange || "Not provided"}
                </dd>
              </div>
              <div>
                <dt className="text-[#858585]">Timeline</dt>
                <dd className="font-medium mt-0.5">
                  {activeLead.timeline || "Not provided"}
                </dd>
              </div>
              <div>
                <dt className="text-[#858585]">WhatsApp Consent</dt>
                <dd className="font-medium mt-0.5">
                  {activeLead.consentWhatsApp ? "Opted In" : "Not Given"}
                </dd>
              </div>
            </dl>

            <div className="bg-[#F5F4F0] p-4 space-y-1.5 text-xs">
              <p className="font-medium uppercase tracking-[0.08em]">
                Score: {activeLead.score} ({activeLead.priority} Priority)
              </p>
              {activeLead.scoreReasons.map((reason) => (
                <p key={reason} className="text-[#454545]">
                  · {reason}
                </p>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Add internal follow-up note..."
                className="flex-1 bg-[#F5F4F0] border border-[#E7E5E0] rounded-lg px-3 py-2 text-sm focus:border-[#191919] focus:outline-none"
              />
              <button
                type="button"
                onClick={() =>
                  newNote.trim() &&
                  handleUpdateLead(activeLead.id, { newNote })
                }
                className="px-4 py-2 bg-[#191919] text-[#FFFFFF] text-xs uppercase tracking-[0.08em] cursor-pointer"
              >
                Save
              </button>
            </div>

            <div className="space-y-3 border-t border-[#E7E5E0] pt-5">
              <h3 className="text-[11px] uppercase tracking-[0.12em] text-[#858585]">
                Audit &amp; Activity Timeline
              </h3>
              <ul className="space-y-3">
                {activeLead.activities.map((act) => (
                  <li
                    key={act.id}
                    className="text-xs border-l border-[#A88964] pl-3 space-y-0.5"
                  >
                    <p className="text-[#191919]">{act.description}</p>
                    <p className="text-[#858585] tabular-nums">
                      {act.actor} · {formatDateTime(act.createdAt)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </motion.div>
        )}
      </AnimatePresence>
    </AdminShell>
  );
}
