"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plus, Search, FolderOpen, CheckCircle2,
  AlertTriangle, TrendingUp, ChevronRight, Users, Calendar, Award,
  ChevronLeft, RefreshCw, Building2, Phone, Layers
} from "lucide-react";

import { useProjects } from "@/hooks/useProjects";
import { SERVICE_TYPES } from "@/lib/data/projectChecklists";

import KpiCard from "@/components/ui/KpiCard";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";
import EmptyState from "@/components/ui/EmptyState";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import CreateProjectModal from "./CreateProjectModal";

const PAGE_SIZE = 15;

const STATUS_CONFIG = {
  in_progress: { label: "Running",   cls: "bg-blue-100 text-blue-700 border-blue-200 border" },
  on_hold:     { label: "Hold",      cls: "bg-amber-100 text-amber-700 border-amber-200 border" },
  overdue:     { label: "Overdue",   cls: "bg-red-100 text-red-700 border-red-200 border" },
  completed:   { label: "Completed", cls: "bg-emerald-100 text-emerald-700 border-emerald-200 border" },
  
  // Fallbacks
  pending:     { label: "Pending",   cls: "bg-slate-100 text-slate-600 border-slate-200 border" },
  review:      { label: "Review",    cls: "bg-purple-100 text-purple-700 border-purple-200 border" },
};

const STATUS_OPTIONS = [
  { value: "in_progress", label: "Running" },
  { value: "on_hold", label: "Hold" },
  { value: "overdue", label: "Overdue" },
  { value: "completed", label: "Completed" },
];

function formatDate(iso) {
  if (!iso) return "No deadline";
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function getProgress(project) {
  if (project.serviceType === "isi" || project.serviceType === "bis_crs" || project.serviceType === "hallmarking" || project.serviceType === "fmcs") {
    const allStages = project.isCodes && project.isCodes.length > 0
      ? project.isCodes.flatMap(c => c.stages || [])
      : (project.isiStages || []);
    const total = allStages.reduce((a, s) => a + (s.steps ? s.steps.length : 0), 0);
    const done  = allStages.reduce((a, s) => a + (s.steps ? s.steps.filter(st => st.done).length : 0), 0);
    return total > 0 ? { done, total, pct: Math.round((done / total) * 100) } : { done: 0, total: 0, pct: 0 };
  }
  const cl = project.checklist || [];
  const done = cl.filter(i => i.done).length;
  return { done, total: cl.length, pct: cl.length > 0 ? Math.round((done / cl.length) * 100) : 0 };
}

function ProjectCard({ project, onClick }) {
  const typeConfig = SERVICE_TYPES[project.serviceType] || { label: project.serviceType, color: "bg-gray-100 text-gray-600 border-gray-200" };
  const statusConfig = STATUS_CONFIG[project.status] || { label: project.status, cls: "bg-gray-100 text-gray-600" };
  const { done, total, pct } = getProgress(project);
  const isOverdue = project.status === "overdue";
  const isDone = project.status === "completed";

  // Certificate validity checks
  const certDateStr = project.certValidityDate || project.fmcsCertValidityDate;
  const certDate = certDateStr ? new Date(certDateStr) : null;
  const now = new Date();
  let thresholdDays = 0;
  if (project.serviceType === "fmcs") thresholdDays = 120; // 4 months
  else if (project.serviceType === "hallmarking") thresholdDays = 60; // 2 months
  else if (project.serviceType === "bis_crs") thresholdDays = 60; // 2 months
  else if (project.serviceType === "isi") thresholdDays = 30; // 1 month

  const thresholdDate = new Date(now.getTime() + thresholdDays * 24 * 60 * 60 * 1000);
  const certExpired = certDate && certDate <= now;
  const certNearExpiry = certDate && !certExpired && certDate <= thresholdDate;

  const showClient =
    !!project.clientName?.trim() &&
    project.clientName.trim().toLowerCase() !== (project.projectName || "").trim().toLowerCase();

  const isCodeText =
    project.isCodes && project.isCodes.length > 0
      ? project.isCodes.map(c => c.code).filter(Boolean).join(", ")
      : project.isCode || "";

  const stages =
    project.isCodes && project.isCodes.length > 0
      ? (project.isCodes[0]?.stages || [])
      : (project.isiStages || []);
  const currentStage = stages.find(s => s.steps?.some(st => !st.done));

  return (
    <div
      onClick={onClick}
      className={`min-w-0 bg-white rounded-2xl border overflow-hidden transition-all duration-200 cursor-pointer group flex flex-col shadow-xs ${
        isDone
          ? "border-gray-200/90 hover:border-emerald-300 hover:shadow-md"
          : isOverdue
          ? "border-red-200/80 hover:border-red-300 hover:shadow-md"
          : "border-gray-200/90 hover:border-blue-300 hover:shadow-md"
      }`}
    >
      <div className="p-3 flex flex-col flex-1 min-w-0">
        {/* Top Row: ID + Service Type on left, Status on right */}
        <div className="flex items-center justify-between gap-1.5 mb-2 min-w-0">
          <div className="flex items-center gap-1 min-w-0">
            <span className="text-[10px] font-bold text-gray-800 font-mono bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200/80 flex-shrink-0">
              {project.id}
            </span>
            <Badge label={typeConfig.label} colorClass={typeConfig.color} />
          </div>
          <Badge label={statusConfig.label} colorClass={statusConfig.cls} />
        </div>

        {/* Project Name & Client (only show client if different from project name) */}
        <div className="mb-2 min-w-0">
          <h3 className="text-[13.5px] font-bold text-gray-900 leading-snug line-clamp-2 break-words group-hover:text-blue-600 transition-colors">
            {project.projectName}
          </h3>
          {showClient && (
            <p className="text-[11px] text-gray-600 mt-0.5 flex items-center gap-1 min-w-0">
              <Building2 size={11} className="text-gray-400 flex-shrink-0" />
              <span className="truncate font-medium">{project.clientName}</span>
            </p>
          )}
        </div>

        {/* Essential Project Details (IS Code, Current Stage, Contact, Cert Expiry) */}
        <div className="space-y-1 mb-2.5 min-w-0">
          {isCodeText && (
            <p className="text-[11px] text-indigo-700 font-semibold truncate flex items-center gap-1">
              <Layers size={11} className="text-indigo-500 flex-shrink-0" />
              <span className="truncate">{isCodeText}</span>
            </p>
          )}
          {currentStage && !isDone && (
            <p className="text-[11px] text-gray-600 truncate">
              <span className="font-semibold text-gray-700">Stage:</span> {currentStage.label}
            </p>
          )}
          {project.phone && (
            <p className="text-[11px] text-gray-600 truncate flex items-center gap-1">
              <Phone size={10} className="text-gray-400 flex-shrink-0" />
              <span className="truncate font-medium">{project.phone}</span>
            </p>
          )}
          {(certExpired || certNearExpiry) && (
            <div className="pt-0.5">
              {certExpired ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-red-50 text-red-700 border border-red-200 px-1.5 py-0.5 rounded">
                  <RefreshCw size={9} /> Certificate Expired
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.5 rounded">
                  <RefreshCw size={9} /> Renewal Due
                </span>
              )}
            </div>
          )}
        </div>

        {/* Compact Progress Bar */}
        {total > 0 && (
          <div className="mt-auto pt-1">
            <div className="flex items-center justify-between text-[11px] mb-1">
              <span className="font-semibold text-gray-600">{done} / {total} steps</span>
              <span className={`font-bold ${pct === 100 ? "text-emerald-600" : "text-gray-900"}`}>{pct}%</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  pct === 100 ? "bg-emerald-500" : "bg-blue-600"
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Subtle Tinted Footer */}
      <div className="bg-gray-50/80 px-3 py-2 border-t border-gray-100 flex items-center justify-between gap-2 text-[10.5px] font-semibold text-gray-700">
        <div className="flex items-center gap-1 min-w-0">
          <Calendar size={11} className="text-gray-500 flex-shrink-0" />
          <span className="truncate">{formatDate(project.dueDate)}</span>
        </div>
        {project.assignedToNames?.length > 0 && (
          <div className="flex items-center gap-1 min-w-0">
            <Users size={11} className="text-gray-500 flex-shrink-0" />
            <span className="truncate max-w-[95px]">
              {project.assignedToNames.slice(0, 2).join(", ")}
              {project.assignedToNames.length > 2 && ` +${project.assignedToNames.length - 2}`}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function Pagination({ currentPage, totalPages, totalItems, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
    .filter(p => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
    .reduce((acc, p, idx, arr) => {
      if (idx > 0 && arr[idx - 1] !== p - 1) acc.push("...");
      acc.push(p);
      return acc;
    }, []);

  return (
    <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-2">
      <p className="text-xs text-gray-400">
        Page {currentPage} of {totalPages} · {totalItems} projects
      </p>
      <div className="flex items-center gap-1">
        <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}
          className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 transition cursor-pointer">
          <ChevronLeft size={14} className="text-gray-600" />
        </button>
        {pages.map((p, i) =>
          p === "..." ? (
            <span key={`d${i}`} className="text-xs text-gray-400 px-1">…</span>
          ) : (
            <button key={p} onClick={() => onPageChange(p)}
              className={`w-7 h-7 rounded-lg text-xs font-semibold transition cursor-pointer ${currentPage === p ? "bg-gray-900 text-white" : "hover:bg-gray-100 text-gray-600"}`}>
              {p}
            </button>
          )
        )}
        <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}
          className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 transition cursor-pointer">
          <ChevronRight size={14} className="text-gray-600" />
        </button>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const router = useRouter();

  const [filters, setFilters] = useState({ search: "", serviceType: "", status: "" });
  const { projects, stats, loading, isManager, refetch } = useProjects(filters);
  const [showCreate, setShowCreate] = useState(false);
  const [activePage, setActivePage]       = useState(1);
  const [completedPage, setCompletedPage] = useState(1);

  const activeProjects    = projects.filter(p => p.status !== "completed");
  const completedProjects = projects.filter(p => p.status === "completed");
  const overdueProjects   = projects.filter(p => p.status === "overdue");

  const activeTotalPages    = Math.ceil(activeProjects.length / PAGE_SIZE);
  const activeSlice         = activeProjects.slice((activePage - 1) * PAGE_SIZE, activePage * PAGE_SIZE);

  const completedTotalPages = Math.ceil(completedProjects.length / PAGE_SIZE);
  const completedSlice      = completedProjects.slice((completedPage - 1) * PAGE_SIZE, completedPage * PAGE_SIZE);

  const handleFilter = (key, val) => {
    setFilters(f => ({ ...f, [key]: val }));
    setActivePage(1);
    setCompletedPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-50/80 p-3 sm:p-4" style={{ fontFamily: "Inter, sans-serif" }}>
      <div className="max-w-[1440px] mx-auto space-y-3">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
              <FolderOpen size={18} />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 leading-tight">
                Certification Projects
              </h1>
              <p className="text-xs font-medium text-gray-600 hidden sm:block">Manage ISI, FMCS, Hallmarking &amp; BIS CRS certification projects</p>
            </div>
          </div>
          {isManager && (
            <button onClick={() => setShowCreate(true)}
              className="flex items-center justify-center gap-1.5 px-3.5 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl hover:bg-blue-700 transition shadow-sm cursor-pointer w-full sm:w-auto">
              <Plus size={14} /> New Project
            </button>
          )}
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          <KpiCard compact icon={FolderOpen}    label="Total Projects" value={projects.length}          colorClass="bg-blue-100 text-blue-600" />
          <KpiCard compact icon={TrendingUp}    label="Active"         value={activeProjects.length}    colorClass="bg-indigo-100 text-indigo-600" />
          <KpiCard compact icon={CheckCircle2}  label="Completed"      value={completedProjects.length} colorClass="bg-emerald-100 text-emerald-600" />
          <KpiCard compact icon={AlertTriangle} label="Overdue"        value={overdueProjects.length}   colorClass="bg-red-100 text-red-600" />
        </div>

        {/* Service Type Tabs + Filters */}
        <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs p-2.5 space-y-2">
          <div className="inline-flex items-center gap-1 p-1 bg-gray-100/90 border border-gray-200/70 rounded-xl overflow-x-auto max-w-full">
            {[{ key: "", label: "All" }, ...Object.entries(SERVICE_TYPES).map(([k, v]) => ({ key: k, label: v.label }))].map(({ key, label }) => {
              const isActive = filters.serviceType === key;
              return (
                <button key={key} onClick={() => handleFilter("serviceType", key)}
                  className={`whitespace-nowrap px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                    isActive ? "bg-white text-gray-900 shadow-xs ring-1 ring-gray-200/80" : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
                  }`}>
                  {label}{key && stats?.byType?.[key] !== undefined ? ` (${stats.byType[key]})` : ""}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
              <input type="text" placeholder="Search by project name or client..."
                value={filters.search} onChange={e => handleFilter("search", e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-gray-50/70 border border-gray-200 rounded-xl text-xs font-medium text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition" />
            </div>
            <select value={filters.status} onChange={e => handleFilter("status", e.target.value)}
              className="px-3 py-1.5 bg-gray-50/70 border border-gray-200 rounded-xl text-xs font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer">
              <option value="">All Statuses</option>
              {STATUS_OPTIONS.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
            {(filters.search || filters.status) && (
              <button
                className="px-2.5 py-1.5 text-xs text-gray-700 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-xl font-bold cursor-pointer transition"
                onClick={() => { setFilters(f => ({ ...f, search: "", status: "" })); setActivePage(1); setCompletedPage(1); }}>Clear</button>
            )}
          </div>
        </div>

        {/* Projects List */}
        {loading ? (
          <LoadingSpinner />
        ) : projects.length === 0 ? (
          <EmptyState icon={FolderOpen} title="No projects found"
            description={isManager ? "Click \"New Project\" to create one." : "No projects assigned to you yet."} />
        ) : (
          <div className="space-y-4">
            {/* Active Projects */}
            {activeProjects.length > 0 && (
              <div>
                <h2 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <TrendingUp size={13} className="text-blue-600" />
                  <span>Active Projects</span>
                  <span className="bg-blue-50 text-blue-700 border border-blue-200/70 px-2 py-0.5 rounded-full text-[10px] font-bold">{activeProjects.length}</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                  {activeSlice.map(project => (
                    <ProjectCard key={project.id} project={project}
                      onClick={() => router.push(`/projects/${project.id}`)} />
                  ))}
                </div>
                <Pagination
                  currentPage={activePage}
                  totalPages={activeTotalPages}
                  totalItems={activeProjects.length}
                  onPageChange={setActivePage}
                />
              </div>
            )}

            {completedProjects.length > 0 && (
              <div>
                <h2 className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Award size={13} className="text-emerald-600" />
                  <span>Completed Projects</span>
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/70 px-2 py-0.5 rounded-full text-[10px] font-bold">{completedProjects.length}</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                  {completedSlice.map(project => (
                    <ProjectCard key={project.id} project={project}
                      onClick={() => router.push(`/projects/${project.id}`)} />
                  ))}
                </div>
                <Pagination
                  currentPage={completedPage}
                  totalPages={completedTotalPages}
                  totalItems={completedProjects.length}
                  onPageChange={setCompletedPage}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {showCreate && <CreateProjectModal onClose={() => setShowCreate(false)} onCreated={refetch} />}
    </div>
  );
}
