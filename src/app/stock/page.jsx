"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  Plus, Search, RefreshCw,
  ClipboardList, PackageCheck, Truck,
  CheckCircle2, XCircle,
  BarChart3, AlertTriangle, Calendar, X,
  SlidersHorizontal, ChevronLeft, ChevronRight,
  User, Car, Building2, Hash, Package, ArrowRight,
  Filter, ChevronDown, Scale, TrendingUp, TrendingDown,
  Layers, ArrowUpCircle, ArrowDownCircle, Boxes,
  FileText, ExternalLink, Eye, Download, Camera, Video, Bell, Check, Pencil
} from "lucide-react"; 
import api from "@/services/api";
import DataTable from "@/components/common/DataTable";
import { useAuth } from "@/context/AuthContext";
import * as XLSX from "xlsx";
import GateEntryModal from "./GateEntryModal";
import StockEntryModal from "./StockEntryModal";
import StockExitModal from "./StockExitModal";

const fmtDate = (val) => {
  if (!val) return null;
  try {
    const d = val?.toDate ? val.toDate() : new Date(val);
    return { short: d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }), year: d.getFullYear() };
  } catch { return null; }
};

const toDateStr = (val) => {
  if (!val) return "";
  try {
    const d = val?.toDate ? val.toDate() : new Date(val);
    return d.toISOString().split("T")[0];
  } catch { return ""; }
};

const fmtDateFull = (val) => {
  if (!val) return "—";
  try {
    const d = val?.toDate ? val.toDate() : new Date(val);
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  } catch { return "—"; }
};

const kgStr = (v) => (v != null && v !== "") ? `${Number(v).toLocaleString()} kg` : null;
const round2 = (n) => Math.round(((Number(n) || 0) + Number.EPSILON) * 100) / 100;
const roundQty = (n) => Math.round(((Number(n) || 0) + Number.EPSILON) * 1000) / 1000;
const fmtGstPct = (entry, qtyKey) => {
  if (entry.gstPercentage != null && entry.gstPercentage !== "") {
    const p = round2(entry.gstPercentage);
    return p > 0 ? `${p}%` : null;
  }
  const prodAmt = entry.productAmount ? Number(entry.productAmount) : (entry.amountPerKg && entry[qtyKey] ? Number(entry.amountPerKg) * Number(entry[qtyKey]) : 0);
  if (!prodAmt || !entry.gstAmount) return null;
  const pct = round2((Number(entry.gstAmount) / prodAmt) * 100);
  return pct > 0 ? `${pct}%` : null;
};

const Tag = ({ children, color = "gray" }) => {
  const styles = {
    green:  "bg-emerald-50 text-emerald-700 ring-emerald-200",
    red:    "bg-red-50 text-red-600 ring-red-200",
    blue:   "bg-blue-50 text-blue-700 ring-blue-200",
    orange: "bg-orange-50 text-orange-700 ring-orange-200",
    gray:   "bg-gray-100 text-gray-600 ring-gray-200",
    amber:  "bg-amber-50 text-amber-700 ring-amber-200",
  };
  return (
    <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-semibold ring-1 ring-inset ${styles[color]}`}>
      {children}
    </span>
  );
};

const YesNo = ({ val }) => {
  if (val === true)  return <Tag color="green"><CheckCircle2 size={9} />Yes</Tag>;
  if (val === false) return <Tag color="red"><XCircle size={9} />No</Tag>;
  return <span className="text-gray-300 text-[10px]">—</span>;
};

const DateChip = ({ val }) => {
  const d = fmtDate(val);
  if (!d) return <span className="text-gray-300 text-[10px]">—</span>;
  return (
    <span className="inline-flex items-baseline gap-0.5 text-gray-500 text-[10px]">
      <span className="font-semibold text-gray-700">{d.short}</span>
      <span className="text-gray-400">{d.year}</span>
    </span>
  );
};

const GATE_COLS = [
  { key: "gateEntryId",            label: "ID" },
  { key: "productName",            label: "Product" },
  { key: "itemBatchNumber",        label: "Batch No." },
  { key: "warehouseLocation",      label: "Warehouse Loc." },
  { key: "quantityKg",             label: "Qty (kg)" },
  { key: "vehicleNumber",          label: "Vehicle" },
  { key: "transporterName",        label: "Transporter" },
  { key: "invoiceDocPresent",      label: "Invoice" },
  { key: "invoiceDocNumber",       label: "Invoice No." },
  { key: "ewayBillPresent",        label: "E-Way" },
  { key: "ewayBillNumber",         label: "E-Way No." },
  { key: "fssaiLicenseApplicable", label: "FSSAI" },
  { key: "coaAvailable",           label: "COA" },
  { key: "importedByOther",        label: "Imported By" },
  { key: "entryDate",              label: "Date" },
  { key: "createdByName",          label: "By" },
];

const ENTRY_COLS = [
  { key: "stockEntryId",   label: "ID" },
  { key: "invoiceNumber",  label: "Invoice No." },
  { key: "productName",    label: "Product" },
  { key: "batchNumber",    label: "Batch No." },
  { key: "warehouseLocation", label: "Warehouse Loc." },
  { key: "billFrom",       label: "From" },
  { key: "billTo",         label: "To" },
  { key: "totalBilledQty", label: "Total Qty" },
  { key: "approvedQty",    label: "Approved" },
  { key: "rejectedQty",    label: "Rejected" },
  { key: "entryDate",      label: "Date" },
  { key: "amountPerKg",    label: "Amount/kg" },
  { key: "productAmount",  label: "Product Amount" },
  { key: "gstAmount",      label: "GST Amount" },
  { key: "totalAmountWithGst", label: "Total Amount" },
  { key: "createdByName",  label: "By" },
];

const EXIT_COLS = [
  { key: "stockExitId",      label: "ID" },
  { key: "invoiceDocNumber", label: "Invoice No." },
  { key: "productName",      label: "Product" },
  { key: "batchNumber",      label: "Batch No." },
  { key: "warehouseLocation", label: "Warehouse Loc." },
  { key: "qtyDispatched",    label: "Qty (kg)" },
  { key: "buyerCompanyName", label: "Company" },
  { key: "transportMode",    label: "Mode" },
  { key: "exitDate",         label: "Date" },
  { key: "amountPerKg",    label: "Amount/kg" },
  { key: "productAmount",  label: "Product Amount" },
  { key: "gstAmount",      label: "GST Amount" },
  { key: "totalAmountWithGst", label: "Total Amount" },
  { key: "createdByName",    label: "By" },
];

const initCols = (defs) => defs.map(c => c.key); 

const YES_NO_KEYS = new Set(["invoiceDocPresent","ewayBillPresent","fssaiLicenseApplicable","coaAvailable",
  "invoiceMatchesEway","vehicleNumberMatch","productMatchesInvoice","productMatchesEway","transporterReceiptMatch"]);
const KG_KEYS     = new Set(["totalBilledQty","approvedQty","rejectedQty","qtyDispatched","quantityKg"]);
const CURRENCY_KEYS = new Set(["totalValue", "totalAmountWithGst", "amountPerKg", "productAmount", "gstAmount"]);
const DATE_KEYS   = new Set(["entryDate","exitDate","createdAt"]);
const ID_COLOR    = { gateEntryId: "blue", stockEntryId: "green", stockExitId: "orange" };

function CellValue({ col, entry }) {
  const v = col === "importedByOther" ? (entry.importedByOther || entry.importedBy)
          : col === "warehouseLocation" ? (entry.warehouseLocation || entry.warehouseAddress)
          : col === "invoiceDocNumber" ? (entry.invoiceDocNumber || entry.companyInvoiceDetails)
          : entry[col];
  if (YES_NO_KEYS.has(col)) return <YesNo val={v} />;
  if (DATE_KEYS.has(col))   return <DateChip val={v} />;
  if (ID_COLOR[col]) {
    const c = { blue: "text-blue-700 bg-blue-50", green: "text-emerald-700 bg-emerald-50", orange: "text-orange-700 bg-orange-50" }[ID_COLOR[col]];
    return (
      <div className="flex items-center gap-1.5">
        <span className={`font-mono text-[11px] font-bold px-1.5 py-0.5 rounded ${c}`}>{v || "—"}</span>
        {entry.hasUnreadRemark && <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shadow-sm shadow-red-200" title="New Remark" />}
      </div>
    );
  }
  if (KG_KEYS.has(col)) {
    if (col === "rejectedQty" && v) {
      return <Tag color="red"><AlertTriangle size={8} />{Number(v).toLocaleString()} kg</Tag>;
    }
    const s = kgStr(v);
    return s ? <span className="text-[11px] font-bold text-gray-800">{s}</span> : <span className="text-gray-300 text-[10px]">—</span>;
  }
  if (CURRENCY_KEYS.has(col)) {
    const sym = entry.currency === 'USD' ? '$' : '₹';
    return v ? <span className="text-[11px] font-bold text-gray-800">{sym}{Number(v).toLocaleString()}</span> : <span className="text-gray-300 text-[10px]">—</span>;
  }
  return v ? <span className="text-[11px] text-gray-700">{v}</span> : <span className="text-gray-300 text-[10px]">—</span>;
}

function Pagination({ total, page, pageSize, onChange }) {
  const totalPages = Math.ceil(total / pageSize);
  if (totalPages <= 1) return null;
  const start = (page - 1) * pageSize + 1;
  const end   = Math.min(page * pageSize, total);

  const nums = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) nums.push(i);
    else if (nums[nums.length - 1] !== 0) nums.push(0);
  }

  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100 bg-white">
      <span className="text-[10px] text-gray-400">{start}–{end} of {total}</span>
      <div className="flex items-center gap-1">
        <button onClick={() => onChange(page - 1)} disabled={page === 1}
          className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-400 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
        ><ChevronLeft size={13} /></button>
        {nums.map((n, i) => n === 0 ? (
          <span key={`d${i}`} className="w-7 h-7 flex items-center justify-center text-[10px] text-gray-300">…</span>
        ) : (
          <button key={n} onClick={() => onChange(n)}
            className={`w-7 h-7 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              n === page ? "bg-gray-900 text-white" : "text-gray-500 hover:bg-gray-100"
            }`}
          >{n}</button>
        ))}
        <button onClick={() => onChange(page + 1)} disabled={page === totalPages}
          className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-400 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
        ><ChevronRight size={13} /></button>
      </div>
    </div>
  );
}

function MediaLightbox({ item, onClose }) {
  if (!item) return null;
  const isVideo = item.isVideo;

  const handleDownload = async () => {
    try {
      const resp = await fetch(item.url);
      const blob = await resp.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = item.label.replace(/\s+/g, "_") + (isVideo ? ".mp4" : ".jpg");
      a.click();
      URL.revokeObjectURL(a.href);
    } catch {
      window.open(item.url, "_blank");
    }
  };

  return (
    <div
      style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.96)", display: "flex", flexDirection: "column" }}
      onClick={onClose}
    >
      <div
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", flexShrink: 0, background: "rgba(0,0,0,0.6)" }}
        onClick={e => e.stopPropagation()}
      >
        <span style={{ color: "white", fontSize: 14, fontWeight: 700 }}>{item.label}</span>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={handleDownload}
            style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", background: "rgba(255,255,255,0.15)", color: "white", border: "none", borderRadius: 10, fontSize: 12, fontWeight: 700, cursor: "pointer" }}
          >
            <Download size={13} /> Download
          </button>
          <button
            onClick={onClose}
            style={{ width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "50%", cursor: "pointer" }}
          >
            <X size={15} color="white" />
          </button>
        </div>
      </div>
      <div
        style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: 8 }}
        onClick={e => e.stopPropagation()}
      >
        {isVideo ? (
          <video
            src={item.url}
            controls
            autoPlay
            playsInline
            style={{ maxWidth: "100%", maxHeight: "100%", borderRadius: 12 }}
          />
        ) : (
          <img
            src={item.url}
            alt={item.label}
            style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", borderRadius: 12, display: "block" }}
          />
        )}
      </div>
    </div>
  );
}

function MediaCard({ label, url, isVideo, onView }) {
  if (!url) return null;
  const Icon = isVideo ? Video : Camera;
  const colorCls = isVideo
    ? "bg-purple-50 text-purple-600 border-purple-100"
    : "bg-blue-50 text-blue-600 border-blue-100";
  const iconBg = isVideo ? "bg-purple-100" : "bg-blue-100";

  return (
    <div className={`flex items-center gap-3 p-3 rounded-xl border ${colorCls} cursor-default`}>
      <div className={`w-9 h-9 ${iconBg} rounded-lg flex items-center justify-center flex-shrink-0`}>
        <Icon size={16} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold text-gray-700 truncate">{label}</p>
        <p className="text-[10px] text-gray-400">{isVideo ? "Video file" : "Image file"}</p>
      </div>
      <button
        onClick={() => onView({ label, url, isVideo })}
        className="flex items-center gap-1 px-2.5 py-1.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-[10px] font-bold rounded-lg cursor-pointer transition-colors flex-shrink-0"
      >
        <Eye size={11} /> View
      </button>
    </div>
  );
}

const parseRemarkLine = (line) => {
  const match = String(line || "").match(/^\[(\d{1,4}[/.-]\d{1,2}[/.-]\d{1,4})\s+([^\]]+)\]:\s?(.*)$/);
  if (!match) return { header: "", date: "", author: "", text: String(line || "") };
  return { header: `[${match[1]} ${match[2]}]:`, date: match[1], author: match[2].trim(), text: match[3] };
};

function DetailModal({ entry, type, onClose, onEdit, onAddRemark, onUpdateRemark, onMarkRemarkDone }) {
  const { user } = useAuth();
  const [lightbox, setLightbox] = useState(null);
  const [remarkText, setRemarkText] = useState("");
  const [isSubmittingRemark, setIsSubmittingRemark] = useState(false);
  const [editingKey, setEditingKey] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  
  if (!entry) return null;

  const rawRemarks = entry.remarks || "";
  const splitIndex = rawRemarks.indexOf("\n[");
  const originalNote = splitIndex !== -1 ? rawRemarks.slice(0, splitIndex).trim() : rawRemarks.trim();
  const oldHistoryRaw = splitIndex !== -1 ? rawRemarks.slice(splitIndex + 1) : "";
  const newHistoryRaw = Array.isArray(entry.remarkHistory)
    ? entry.remarkHistory.join("\n")
    : String(entry.remarkHistory || "");

  const historyItems = [];
  if (oldHistoryRaw) {
    oldHistoryRaw.split("\n").forEach((line, idx) => {
      if (line.trim()) {
        historyItems.push({ source: "remarks", index: idx, key: `remarks:${idx}`, line, ...parseRemarkLine(line) });
      }
    });
  }
  if (newHistoryRaw) {
    newHistoryRaw.split("\n").forEach((line, idx) => {
      if (line.trim()) {
        historyItems.push({ source: "remarkHistory", index: idx, key: `remarkHistory:${idx}`, line, ...parseRemarkLine(line) });
      }
    });
  }

  const currentUserName = (user?.name || "").trim().toLowerCase();
  const lastItem = historyItems.length > 0 ? historyItems[historyItems.length - 1] : null;
  const lastRemarkByCurrentUser = Boolean(
    currentUserName && lastItem && lastItem.author && lastItem.author.toLowerCase() === currentUserName
  );
  const hasHistory = historyItems.length > 0;

  const cfg = {
    gate:  { title: "Gate Entry",  id: entry.gateEntryId,  color: "blue",   Icon: ClipboardList },
    entry: { title: "Stock Entry", id: entry.stockEntryId, color: "emerald", Icon: PackageCheck },
    exit:  { title: "Stock Exit",  id: entry.stockExitId,  color: "orange",  Icon: Truck },
  }[type];
  const hdrBg = { blue: "bg-blue-600", emerald: "bg-emerald-600", orange: "bg-orange-500" }[cfg.color];
  const { Icon } = cfg;

  const Row = ({ label, value, isYN }) => {
    if (!value && value !== 0 && value !== false) return null;
    return (
      <div className="flex items-start gap-4 py-2 border-b border-gray-50 last:border-0">
        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide w-1/2 flex-shrink-0 mt-0.5">{label}</span>
        <div className="flex-1">
          {isYN ? <YesNo val={value} /> : <span className="text-xs text-gray-900 font-bold">{value}</span>}
        </div>
      </div>
    );
  };

  const Sec = ({ title, children }) => {
    const hasContent = React.Children.toArray(children).some(child => {
      if (!child) return false;
      if (child.props && child.type === Row) {
        const v = child.props.value;
        return (v !== null && v !== undefined && v !== "");
      }
      return true;
    });
    
    if (!hasContent) return null;
    return (
      <div className="mb-4">
        <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-1.5 px-4">{title}</p>
        <div className="mx-0 bg-white border border-gray-100 rounded-xl px-4 divide-y divide-gray-50">{children}</div>
      </div>
    );
  };

  return (
    <>
      {lightbox && <MediaLightbox item={lightbox} onClose={() => setLightbox(null)} />}

      <div className="fixed inset-0 bg-black/60 z-[200] flex items-end sm:items-center justify-center sm:p-4">
        <div className="bg-gray-50 w-full sm:max-w-2xl flex flex-col rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[90vh]">
          <div className={`${hdrBg} px-5 py-4 rounded-t-2xl flex-shrink-0`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                  <Icon size={16} className="text-white" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">{cfg.title}</h2>
                  <p className="text-[11px] text-white/70 font-mono">{cfg.id || "—"}</p>
                </div>
              </div>
              <button onClick={onClose}
                className="w-8 h-8 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-xl cursor-pointer transition-colors">
                <X size={14} className="text-white" />
              </button>
            </div>
          </div>
          <div className="overflow-y-auto flex-1 py-3">
            {type === "gate" && (
              <>
                {(entry.driverPhoto || entry.gateOpeningVideo || entry.productPhoto || entry.productVideo) && (
                  <div className="mb-4 px-4">
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-2">Media Evidence</p>
                    <div className="space-y-2">
                      <MediaCard label="Driver Photo"       url={entry.driverPhoto}      isVideo={false} onView={setLightbox} />
                      <MediaCard label="Gate Opening Video" url={entry.gateOpeningVideo} isVideo={true}  onView={setLightbox} />
                      <MediaCard label="Product Photo"      url={entry.productPhoto}     isVideo={false} onView={setLightbox} />
                      <MediaCard label="Product Video"      url={entry.productVideo}     isVideo={true}  onView={setLightbox} />
                    </div>
                  </div>
                )}

              <Sec title="Product Details">
                <Row label="Product Name"   value={entry.productName} />
                <Row label="Packaging"      value={entry.packagingDetails} />
                <Row label="Batch No."      value={entry.itemBatchNumber} />
                <Row label="Location / Address" value={entry.warehouseLocation || entry.warehouseAddress} />
                <Row label="Gate Qty (kg)"  value={entry.quantityKg != null ? `${Number(entry.quantityKg).toLocaleString()} kg` : null} />
                <Row label="Imported By"    value={entry.importedByOther || entry.importedBy} />
              </Sec>

              <Sec title="Documents">
                {/* Invoice */}
                <div className="py-2.5 border-b border-gray-50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Invoice</span>
                    <YesNo val={entry.invoiceDocPresent} />
                  </div>
                  {(entry.invoiceDocNumber || entry.companyInvoiceDetails) && (
                    <p className="text-xs text-gray-700 font-medium font-mono">
                      # {entry.invoiceDocNumber || entry.companyInvoiceDetails}
                    </p>
                  )}
                </div>

                {/* E-Way Bill */}
                <div className="py-2.5 border-b border-gray-50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">E-Way Bill</span>
                    <YesNo val={entry.ewayBillPresent} />
                  </div>
                  {(entry.ewayBillNumber || entry.ewayBillDetails) && (
                    <p className="text-xs text-gray-700 font-medium font-mono">
                      # {entry.ewayBillNumber || entry.ewayBillDetails}
                    </p>
                  )}
                </div>

                <div className="py-2 border-b border-gray-50 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Invoice = E-Way Match</span>
                  <YesNo val={entry.invoiceMatchesEway} />
                </div>
                <div className="py-2 border-b border-gray-50 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Vehicle No. Match</span>
                  <YesNo val={entry.vehicleNumberMatch} />
                </div>

                {/* FSSAI */}
                <div className="py-2.5 border-b border-gray-50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">FSSAI</span>
                    <YesNo val={entry.fssaiLicenseApplicable} />
                  </div>
                  {entry.fssaiFssaiNumber && (
                    <p className="text-xs text-gray-700 font-mono"># {entry.fssaiFssaiNumber}</p>
                  )}
                  {entry.fssaiParty && (
                    <p className="text-[10px] text-gray-500">{entry.fssaiParty}</p>
                  )}
                </div>

                {/* COA */}
                <div className="py-2.5 border-b border-gray-50 last:border-0">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">COA (Certificate of Analysis)</span>
                    <YesNo val={entry.coaAvailable} />
                  </div>
                  {entry.coaDetails && (
                    <p className="text-xs text-gray-600 mb-1.5">{entry.coaDetails}</p>
                  )}
                  {entry.coaFile && (
                    <a
                      href={entry.coaFile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 text-[10px] font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      <Eye size={11} />View COA File<ExternalLink size={9} className="opacity-60" />
                    </a>
                  )}
                </div>

                <div className="py-2 border-b border-gray-50 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Product Matches Invoice</span>
                  <YesNo val={entry.productMatchesInvoice} />
                </div>
                <div className="py-2 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Product Matches E-Way</span>
                  <YesNo val={entry.productMatchesEway} />
                </div>
              </Sec>

              <Sec title="Driver & Transport">
                <Row label="Vehicle No."   value={entry.vehicleNumber} />
                <Row label="Transporter"   value={entry.transporterName} />
                <Row label="Trans. GST"    value={entry.transporterGst} />
                <div className="py-2 border-b border-gray-50 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Receipt Match</span>
                  <YesNo val={entry.transporterReceiptMatch} />
                </div>
                <Row label="Driver Name"   value={entry.driverName} />
                <Row label="Driver Phone"  value={entry.driverPhone} />
              </Sec>

              <Sec title="Others">
                <Row label="Seller GST"   value={entry.gstNumberSeller} />
                <Row label="Buyer GST"    value={entry.gstNumberBuyer} />
                <Row label="Entry Date"   value={fmtDateFull(entry.entryDate)} />
                <Row label="Created By"   value={entry.createdByName} />
                <Row label="Original Note" value={originalNote} />
              </Sec>
            </>
          )}
            {type === "entry" && (
              <>
                {(entry.rejectedItemPhoto || entry.rejectedItemVideo) && (
                  <div className="mb-4 px-4">
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-2">Rejection Evidence</p>
                    <div className="space-y-2">
                      <MediaCard label="Rejected Item Photo" url={entry.rejectedItemPhoto} isVideo={false} onView={setLightbox} />
                      <MediaCard label="Rejected Item Video" url={entry.rejectedItemVideo} isVideo={true}  onView={setLightbox} />
                    </div>
                  </div>
                )}
              <Sec title="Invoice & Details">
                <Row label="Invoice No."  value={entry.invoiceNumber} />
                <Row label="Invoice Date" value={entry.invoiceDate} />
                <Row label="Bill From"    value={entry.billFrom} />
                <Row label="Bill To"      value={entry.billTo} />
              </Sec>
              <Sec title="Product Info">
                <Row label="Product Name" value={entry.productName} />
                <Row label="Batch No."    value={entry.batchNumber} />
                <Row label="Location"     value={entry.warehouseLocation} />
                <Row label="HSN Code"     value={entry.hsnCode} />
                <Row label="Vehicle No."  value={entry.vehicleNumber} />
              </Sec>
              <Sec title="Quantity">
                <Row label="Total"    value={kgStr(entry.totalBilledQty)} />
                <Row label="Approved" value={kgStr(entry.approvedQty)} />
                <Row label="Rejected" value={kgStr(entry.rejectedQty)} />
                <Row label="Reason"   value={entry.rejectionReason} />
              </Sec>
              <Sec title="Financials">
                {(() => {
                  const sym = entry.currency === 'USD' ? '$' : '₹';
                  return (
                    <>
                      <Row label="Price/kg"        value={entry.amountPerKg ? `${sym}${Number(entry.amountPerKg).toLocaleString()}` : null} />
                      <Row label="Product Amount"  value={entry.productAmount ? `${sym}${Number(entry.productAmount).toLocaleString()}` : (entry.amountPerKg && entry.approvedQty ? `${sym}${(Number(entry.amountPerKg) * Number(entry.approvedQty)).toLocaleString()}` : null)} />
                      {entry.tdsApplicable && <Row label="TDS Deduction (0.1%)" value={`-${sym}${Number(entry.tdsAmount).toLocaleString()}`} />}
                      {entry.tdsApplicable && <Row label="Product Amount (After TDS)" value={`${sym}${Number(entry.productAmountAfterTds != null ? entry.productAmountAfterTds : (Number(entry.productAmount || 0) - Number(entry.tdsAmount || 0))).toLocaleString()}`} />}
                      <Row 
                        label={(() => {
                          const pct = fmtGstPct(entry, "approvedQty");
                          return pct ? `GST (${pct})` : "GST Amount";
                        })()} 
                        value={entry.gstAmount ? `${sym}${Number(entry.gstAmount).toLocaleString()}` : null} 
                      />
                      <Row label="Total Amount"    value={(() => {
                        return entry.totalAmountWithGst ? `${sym}${Number(entry.totalAmountWithGst).toLocaleString()}` : null;
                      })()} />
                      {entry.currency === 'USD' && (
                        <>
                          <Row label="Exchange Rate"   value={entry.exchangeRate ? `1 USD = ₹${Number(entry.exchangeRate).toLocaleString()}` : null} />
                          <Row label="Total Amount (INR)" value={entry.totalAmountWithGst && entry.exchangeRate ? `₹${(Number(entry.totalAmountWithGst) * Number(entry.exchangeRate)).toLocaleString()}` : null} />
                        </>
                      )}
                      <Row label="Expense Amount"  value={entry.expenseAmount ? `₹${Number(entry.expenseAmount).toLocaleString()}` : null} />
                      <Row label="Expense Reason"  value={entry.expenseReason || null} />
                    </>
                  );
                })()}
              </Sec>
              <Sec title="Witnesses">
                <Row label="Witness"      value={entry.witnessName} />
                <Row label="W. Phone"     value={entry.witnessPhone} />
                <Row label="Other Party"  value={entry.otherPartyName} />
                <Row label="Party Role"   value={entry.otherPartyRole} />
                <Row label="Party Phone"  value={entry.otherPartyPhone} />
              </Sec>
              <Sec title="Other">
                <Row label="Date"       value={fmtDateFull(entry.entryDate)} />
                <Row label="Created By" value={entry.createdByName} />
                <Row label="Gate Entry Ref" value={entry.gateEntryRef} />
                <Row label="Original Note" value={originalNote} />
              </Sec>
            </>
          )}
            {type === "exit" && (
              <>
                {(entry.vehiclePhoto || entry.itemPhoto || entry.itemVideo || entry.exitPhoto || entry.exitVideo) && (
                  <div className="mb-4 px-4">
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-2">Exit Evidence</p>
                    <div className="space-y-2">
                      <MediaCard label="Vehicle Photo" url={entry.vehiclePhoto || entry.exitPhoto} isVideo={false} onView={setLightbox} />
                      <MediaCard label="Item Photo"    url={entry.itemPhoto}                        isVideo={false} onView={setLightbox} />
                      <MediaCard label="Item Video"    url={entry.itemVideo || entry.exitVideo}    isVideo={true}  onView={setLightbox} />
                    </div>
                  </div>
                )}
              <Sec title="Product Details">
                <Row label="Product Name" value={entry.productName} />
                <Row label="Batch No."    value={entry.batchNumber} />
                <Row label="Location"     value={entry.warehouseLocation} />
                <Row label="Qty (kg)"     value={kgStr(entry.qtyDispatched)} />
                <Row label="Packaging"    value={entry.packagingType} />
                <Row label="Destination"  value={entry.destination} />
              </Sec>
              <Sec title="Financials">
                {(() => {
                  const sym = entry.currency === 'USD' ? '$' : '₹';
                  return (
                    <>
                      <Row label="Price/kg"        value={entry.amountPerKg ? `${sym}${Number(entry.amountPerKg).toLocaleString()}` : null} />
                      <Row label="Product Amount"  value={entry.productAmount ? `${sym}${Number(entry.productAmount).toLocaleString()}` : (entry.amountPerKg && entry.qtyDispatched ? `${sym}${(Number(entry.amountPerKg) * Number(entry.qtyDispatched)).toLocaleString()}` : null)} />
                      {entry.tdsApplicable && <Row label="TDS Deduction (0.1%)" value={`-${sym}${Number(entry.tdsAmount).toLocaleString()}`} />}
                      {entry.tdsApplicable && <Row label="Product Amount (After TDS)" value={`${sym}${Number(entry.productAmountAfterTds != null ? entry.productAmountAfterTds : (Number(entry.productAmount || 0) - Number(entry.tdsAmount || 0))).toLocaleString()}`} />}
                      <Row 
                        label={(() => {
                          const pct = fmtGstPct(entry, "qtyDispatched");
                          return pct ? `GST (${pct})` : "GST Amount";
                        })()} 
                        value={entry.gstAmount ? `${sym}${Number(entry.gstAmount).toLocaleString()}` : null} 
                      />
                      <Row label="Total Value"     value={(() => {
                        return entry.totalAmountWithGst ? `${sym}${Number(entry.totalAmountWithGst).toLocaleString()}` : (entry.totalValue ? `${sym}${Number(entry.totalValue).toLocaleString()}` : null);
                      })()} />
                      {entry.currency === 'USD' && (
                        <>
                          <Row label="Exchange Rate"   value={entry.exchangeRate ? `1 USD = ₹${Number(entry.exchangeRate).toLocaleString()}` : null} />
                          <Row label="Total Amount (INR)" value={entry.totalAmountWithGst && entry.exchangeRate ? `₹${(Number(entry.totalAmountWithGst) * Number(entry.exchangeRate)).toLocaleString()}` : null} />
                        </>
                      )}
                      <Row label="Expense Amount"  value={entry.expenseAmount ? `₹${Number(entry.expenseAmount).toLocaleString()}` : null} />
                      <Row label="Expense Reason"  value={entry.expenseReason || null} />
                    </>
                  );
                })()}
              </Sec>
              <Sec title="Buyer Details">
                <Row label="Buyer Name"   value={entry.buyerName} />
                <Row label="Company"      value={entry.buyerCompanyName} />
                <Row label="Phone"        value={entry.buyerPhone} />
                <Row label="GSTIN"        value={entry.buyerGst} />
                <Row label="FSSAI No"     value={entry.buyerFssaiNumber} />
              </Sec>
              <Sec title="Invoice & Document">
                <Row label="Invoice/Doc"  value={entry.invoiceDocNumber} />
                <Row label="E-Way Bill?"  value={entry.ewayBillApplicable} isYN={true} />
                {entry.ewayBillApplicable && <Row label="E-Way No" value={entry.ewayBillNumber} />}
              </Sec>
              <Sec title="Transport">
                <Row label="Mode"         value={entry.transportMode} />
                {(entry.transportMode === "transporter" || (!entry.transportMode && entry.transporterName)) && (
                  <Row label="Transporter"  value={entry.transporterName} />
                )}
                <Row label="Vehicle No"   value={entry.vehicleNumber} />
                <Row label="Driver Name"  value={entry.driverName} />
                <Row label="Driver Phone" value={entry.driverPhone} />
                <Row label="Driver ID"    value={entry.driverId} />
              </Sec>
              <Sec title="Other">
                <Row label="Date"       value={fmtDateFull(entry.exitDate)} />
                <Row label="Created By" value={entry.createdByName} />
                <Row label="Gate Entry Ref" value={entry.gateEntryRef} />
                <Row label="Stock Entry Ref" value={entry.stockEntryRef} />
                <Row label="Original Note" value={originalNote} />
              </Sec>
              </>
            )}
            {/* Remarks History for all types */}
            {hasHistory && (
              <div className="mb-4">
                <div className="flex items-center justify-between mb-1.5 px-4">
                  <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Remarks History</p>
                  {entry.hasUnreadRemark && onMarkRemarkDone && !lastRemarkByCurrentUser && (
                    <button 
                      onClick={onMarkRemarkDone}
                      className="flex items-center gap-1 text-[9px] font-bold uppercase text-white bg-green-500 hover:bg-green-600 px-2 py-0.5 rounded transition-colors cursor-pointer"
                    >
                      <Check size={10} /> Mark as Done
                    </button>
                  )}
                </div>
                <div className={`mx-0 bg-white border ${entry.hasUnreadRemark ? 'border-red-300 shadow-sm shadow-red-100' : 'border-gray-100'} rounded-xl p-4 space-y-2 transition-all`}>
                  {historyItems.map((item) => {
                    const isOwn = Boolean(
                      currentUserName && item.author && item.author.toLowerCase() === currentUserName
                    );
                    const isEditing = editingKey === item.key;

                    const saveEdit = async () => {
                      const trimmed = editingText.trim();
                      if (!trimmed || !onUpdateRemark) return;
                      setIsSavingEdit(true);
                      const ok = await onUpdateRemark(item, trimmed);
                      setIsSavingEdit(false);
                      if (ok) {
                        setEditingKey(null);
                        setEditingText("");
                      }
                    };

                    return (
                      <div key={item.key} className="text-xs text-gray-700 font-medium leading-relaxed">
                        {isEditing ? (
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 bg-blue-50/60 border border-blue-200 rounded-lg p-2">
                            {item.header && (
                              <span className="text-[11px] font-bold text-gray-600 whitespace-nowrap">{item.header}</span>
                            )}
                            <input
                              type="text"
                              value={editingText}
                              autoFocus
                              onChange={(e) => setEditingText(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") saveEdit();
                                if (e.key === "Escape") { setEditingKey(null); setEditingText(""); }
                              }}
                              className="flex-1 px-2.5 py-1 text-xs bg-white border border-gray-200 rounded-md focus:outline-none focus:border-blue-400"
                            />
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={!editingText.trim() || isSavingEdit}
                                onClick={saveEdit}
                                className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-[10px] font-bold rounded-md cursor-pointer transition-colors"
                              >
                                {isSavingEdit ? "Saving..." : "Save"}
                              </button>
                              <button
                                type="button"
                                disabled={isSavingEdit}
                                onClick={() => { setEditingKey(null); setEditingText(""); }}
                                className="px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 text-[10px] font-bold rounded-md cursor-pointer transition-colors"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-start justify-between gap-2 group">
                            <p className="whitespace-pre-wrap break-words flex-1">{item.line}</p>
                            {isOwn && onUpdateRemark && (
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingKey(item.key);
                                  setEditingText(item.text);
                                }}
                                title="Edit your remark"
                                className="flex items-center gap-1 text-[10px] font-bold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-2 py-0.5 rounded-md transition-colors cursor-pointer flex-shrink-0"
                              >
                                <Pencil size={10} /> Edit
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Add Remark Section (Always visible, very useful for viewers) */}
          <div className="px-5 py-4 border-t-2 border-gray-200 shadow-[0_-10px_20px_-5px_rgba(0,0,0,0.1)] bg-white flex-shrink-0 relative z-10">
            <p className="text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-2">Add Remark / Update</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="Type a remark or note..."
                value={remarkText}
                onChange={e => setRemarkText(e.target.value)}
                className="flex-1 px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400"
              />
              <button
                disabled={!remarkText.trim() || isSubmittingRemark}
                onClick={async () => {
                  setIsSubmittingRemark(true);
                  if (onAddRemark) await onAddRemark(remarkText);
                  setRemarkText("");
                  setIsSubmittingRemark(false);
                  onClose();
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold rounded-lg transition-colors whitespace-nowrap"
              >
                {isSubmittingRemark ? "Submitting..." : "Submit Remark"}
              </button>
            </div>
          </div>

          <div className="px-5 py-4 bg-white border-t border-gray-100 rounded-b-2xl flex-shrink-0 flex sm:justify-end flex-col sm:flex-row gap-3">
            {onEdit && (
              <button onClick={onEdit}
                className="w-full sm:w-auto px-6 py-2.5 bg-blue-50 border border-blue-200 hover:bg-blue-100 text-blue-700 text-xs font-bold rounded-xl cursor-pointer transition-colors"
              >Edit</button>
            )}
            <button onClick={onClose}
              className="w-full sm:w-auto px-6 py-2.5 bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold rounded-xl cursor-pointer transition-colors"
            >Close</button>
          </div>
        </div>
      </div>
    </>
  );
}

function GateCard({ e, onClick }) {
  const d = fmtDate(e.entryDate);
  return (
    <div onClick={() => onClick(e)}
      className="bg-blue-50/40 border-[1.5px] border-blue-200 shadow-sm rounded-2xl p-4 cursor-pointer active:scale-[0.99] hover:shadow-md hover:bg-blue-50/80 hover:border-blue-300 transition-all"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <span className="font-mono text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
            {e.gateEntryId}
          </span>
          {e.hasUnreadRemark && (
            <span className="ml-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-red-100 text-red-600 text-[9px] font-bold uppercase border border-red-200 shadow-sm shadow-red-100">
              <Bell size={8} className="animate-pulse" /> New Remark
            </span>
          )}
          <h3 className="text-sm font-bold text-gray-900 mt-1.5 leading-tight">{e.productName || "—"}</h3>
        </div>
        {d && (
          <div className="text-right flex-shrink-0">
            <div className="text-xs font-bold text-gray-700">{d.short}</div>
            <div className="text-[10px] text-gray-400">{d.year}</div>
          </div>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2 text-[11px] mb-3">
        {e.vehicleNumber && (
          <div className="flex items-center gap-1.5 text-gray-600">
            <Car size={11} className="text-gray-400 flex-shrink-0" />
            <span className="truncate font-medium">{e.vehicleNumber}</span>
          </div>
        )}
        {e.transporterName && (
          <div className="flex items-center gap-1.5 text-gray-600">
            <Building2 size={11} className="text-gray-400 flex-shrink-0" />
            <span className="truncate">{e.transporterName}</span>
          </div>
        )}
        {(e.importedByOther || e.importedBy) && (
          <div className="flex items-center gap-1.5 text-gray-600 col-span-2">
            <User size={11} className="text-gray-400 flex-shrink-0" />
            <span className="truncate max-w-[200px] sm:max-w-xs">{e.importedByOther || e.importedBy}</span>
          </div>
        )}
        {(e.warehouseLocation || e.warehouseAddress) && (
          <div className="flex items-center gap-1.5 text-gray-600 col-span-2">
            <Building2 size={11} className="text-gray-400 flex-shrink-0" />
            <span className="truncate max-w-[200px] sm:max-w-xs">{e.warehouseLocation || e.warehouseAddress}</span>
          </div>
        )}
      </div>
      <div className="flex items-center gap-2 pt-2.5 border-t border-gray-50">
        <span className="text-[10px] text-gray-400 mr-1">Docs:</span>
        <span className="text-[10px] text-gray-500">Invoice <YesNo val={e.invoiceDocPresent} /></span>
        <span className="text-[10px] text-gray-500">E-Way <YesNo val={e.ewayBillPresent} /></span>
        {e.createdByName && (
          <span className="ml-auto text-[10px] text-gray-400 flex items-center gap-1">
            <User size={9} />{e.createdByName}
          </span>
        )}
      </div>
    </div>
  );
}

function EntryCard({ e, onClick }) {
  const d = fmtDate(e.entryDate);
  const hasRej = (e.rejectedQty || 0) > 0;
  return (
    <div onClick={() => onClick(e)}
      className="bg-emerald-50/40 border-[1.5px] border-emerald-200 shadow-sm rounded-2xl p-4 cursor-pointer active:scale-[0.99] hover:shadow-md hover:bg-emerald-50/80 hover:border-emerald-300 transition-all"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <span className="font-mono text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
            {e.stockEntryId}
          </span>
          {e.hasUnreadRemark && (
            <span className="ml-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-red-100 text-red-600 text-[9px] font-bold uppercase border border-red-200 shadow-sm shadow-red-100">
              <Bell size={8} className="animate-pulse" /> New Remark
            </span>
          )}
          <h3 className="text-sm font-bold text-gray-900 mt-1.5 leading-tight">{e.productName || "—"}</h3>
        </div>
        {d && (
          <div className="text-right flex-shrink-0">
            <div className="text-xs font-bold text-gray-700">{d.short}</div>
            <div className="text-[10px] text-gray-400">{d.year}</div>
          </div>
        )}
      </div>
      {e.invoiceNumber && (
        <div className="flex items-center gap-1.5 text-[11px] text-gray-500 mb-2 w-full">
          <Hash size={10} className="text-gray-400 flex-shrink-0" />
          <span className="font-mono flex-shrink-0">{e.invoiceNumber}</span>
          {e.billFrom && <><ArrowRight size={9} className="text-gray-300 flex-shrink-0" /><span className="truncate flex-1">{e.billFrom}</span></>}
        </div>
      )}
      {e.totalAmountWithGst != null && (
        <div className="mb-2 px-2 py-1 bg-emerald-50 rounded text-emerald-800 text-[11px] font-bold self-start inline-block">
          {e.currency === 'USD' ? '$' : '₹'}{Number(e.totalAmountWithGst).toLocaleString()}
        </div>
      )}
      <div className="grid grid-cols-3 gap-2 bg-white/60 rounded-xl p-2.5 text-center">
        <div>
          <p className="text-[9px] font-bold text-gray-400 uppercase mb-0.5">Total</p>
          <p className="text-xs font-bold text-gray-800">{kgStr(e.totalBilledQty) || "—"}</p>
        </div>
        <div>
          <p className="text-[9px] font-bold text-gray-400 uppercase mb-0.5">Approved</p>
          <p className="text-xs font-bold text-emerald-700">{kgStr(e.approvedQty) || "—"}</p>
        </div>
        <div>
          <p className="text-[9px] font-bold text-gray-400 uppercase mb-0.5">Rejected</p>
          <p className={`text-xs font-bold ${hasRej ? "text-red-600" : "text-gray-300"}`}>{kgStr(e.rejectedQty) || "0 kg"}</p>
        </div>
      </div>
    </div>
  );
}

function ExitCard({ e, onClick }) {
  const d = fmtDate(e.exitDate);
  return (
    <div onClick={() => onClick(e)}
      className="bg-orange-50/40 border-[1.5px] border-orange-200 shadow-sm rounded-2xl p-4 cursor-pointer active:scale-[0.99] hover:shadow-md hover:bg-orange-50/80 hover:border-orange-300 transition-all"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <span className="font-mono text-[11px] font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded-md">
            {e.stockExitId}
          </span>
          {e.hasUnreadRemark && (
            <span className="ml-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-red-100 text-red-600 text-[9px] font-bold uppercase border border-red-200 shadow-sm shadow-red-100">
              <Bell size={8} className="animate-pulse" /> New Remark
            </span>
          )}
          <h3 className="text-sm font-bold text-gray-900 mt-1.5 leading-tight">{e.productName || "—"}</h3>
        </div>
        {d && (
          <div className="text-right flex-shrink-0">
            <div className="text-xs font-bold text-gray-700">{d.short}</div>
            <div className="text-[10px] text-gray-400">{d.year}</div>
          </div>
        )}
      </div>
      <div className="flex items-center gap-2 flex-wrap text-[10px] sm:text-[11px]">
        {e.qtyDispatched != null && (
          <div className="flex items-center gap-1 bg-orange-50 text-orange-700 px-2.5 py-1 rounded-lg">
            <Scale size={10} /><span className="font-bold">{kgStr(e.qtyDispatched)}</span>
          </div>
        )}
        {e.totalAmountWithGst != null && (
          <div className="flex items-center gap-1 bg-orange-50 text-orange-700 px-2.5 py-1 rounded-lg font-bold">
            {e.currency === 'USD' ? '$' : '₹'}{Number(e.totalAmountWithGst).toLocaleString()}
          </div>
        )}
        {e.buyerName && <span className="text-gray-600 flex items-center gap-1 max-w-[45%]"><User size={10} className="text-gray-400 flex-shrink-0" /><span className="truncate">{e.buyerName}</span></span>}
        {e.vehicleNumber && <span className="text-gray-600 flex items-center gap-1 max-w-[45%]"><Car size={10} className="text-gray-400 flex-shrink-0" /><span className="truncate">{e.vehicleNumber}</span></span>}
        {e.destination && <span className="text-gray-500 max-w-full truncate">→ {e.destination}</span>}
      </div>
    </div>
  );
}

function KpiCard({ icon: Icon, label, value, sub, color, active, onClick }) {
  const C = {
    blue:   { bg: "bg-blue-50",    icon: "text-blue-600",    ring: "ring-blue-300",    activeBg: "bg-blue-600"   },
    green:  { bg: "bg-emerald-50", icon: "text-emerald-600", ring: "ring-emerald-300", activeBg: "bg-emerald-600"},
    orange: { bg: "bg-orange-50",  icon: "text-orange-500",  ring: "ring-orange-300",  activeBg: "bg-orange-500" },
    red:    { bg: "bg-red-50",     icon: "text-red-500",     ring: "ring-red-300",     activeBg: "bg-red-500" },
  }[color] || {};

  return (
    <button
      onClick={onClick}
      disabled={!onClick}
      className={`text-left bg-white rounded-2xl border p-2.5 sm:p-4 flex items-center gap-2 sm:gap-3 transition-all w-full ${
        onClick ? "cursor-pointer" : "cursor-default"
      } ${active
        ? `border-transparent ring-2 ${C.ring} shadow-lg shadow-${color}-100`
        : onClick
        ? "border-gray-100 hover:border-gray-200 hover:shadow-md"
        : "border-gray-100"
      }`}
    >
      <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${active ? C.activeBg : C.bg}`}>
        <Icon size={17} className={`sm:w-4 sm:h-4 w-3.5 h-3.5 ${active ? "text-white" : C.icon}`} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[9px] sm:text-[10px] text-gray-500 font-medium leading-tight">{label}</p>
        <p className="text-[15px] sm:text-xl font-bold text-gray-900 leading-tight mt-0.5">{value ?? "0"}</p>
        {sub && <p className="text-[9px] text-gray-400 hidden sm:block">{sub}</p>}
      </div>
    </button>
  );
}

const PAGE_SIZE = 20;

const EXCEL_MAX_CELL_LEN = 32767;

const fmtExcelDate = (val) => {
  if (!val) return "";
  try {
    const d = val?.toDate ? val.toDate()
            : val?._seconds != null ? new Date(val._seconds * 1000)
            : val?.seconds != null ? new Date(val.seconds * 1000)
            : new Date(val);
    if (isNaN(d.getTime())) return String(val);
    return d.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  } catch {
    return String(val);
  }
};

const fmtRemarkHistory = (val) => {
  if (!val) return "";
  if (Array.isArray(val)) return val.map((item) => (typeof item === "object" ? JSON.stringify(item) : String(item))).join("\n").trim();
  return String(val).trim();
};

const fmtExcelVal = (v) => {
  if (v === null || v === undefined) return "";
  if (typeof v === "boolean") return v ? "Yes" : "No";
  let out = v;
  if (Array.isArray(v)) {
    out = v.map((item) => (typeof item === "object" && item !== null ? JSON.stringify(item) : String(item ?? ""))).join("\n");
  } else if (typeof v === "object") {
    if (v.toDate || v._seconds != null || v.seconds != null) return fmtExcelDate(v);
    out = JSON.stringify(v);
  }
  if (typeof out === "string" && out.length > EXCEL_MAX_CELL_LEN) {
    return out.slice(0, EXCEL_MAX_CELL_LEN - 3) + "...";
  }
  return out;
};

const EXCEL_FIELD_MAPS = {
  gate: [
    ["gateEntryId", "Gate Entry ID"],
    ["entryDate", "Entry Date"],
    ["status", "Status"],
    ["productName", "Product Name"],
    ["packagingDetails", "Packaging Details"],
    ["itemBatchNumber", "Batch No."],
    ["quantityKg", "Quantity (kg)"],
    ["warehouseLocation", "Warehouse Location / Address", (e) => e.warehouseLocation || e.warehouseAddress],
    ["importedBy", "Imported By", (e) => e.importedByOther || e.importedBy],
    ["invoiceDocPresent", "Invoice Present"],
    ["invoiceDocNumber", "Invoice No.", (e) => e.invoiceDocNumber || e.companyInvoiceDetails],
    ["companyInvoiceDetails", "Company Invoice Details"],
    ["ewayBillPresent", "E-Way Bill Present"],
    ["ewayBillNumber", "E-Way Bill No.", (e) => e.ewayBillNumber || e.ewayBillDetails],
    ["ewayBillDetails", "E-Way Bill Details"],
    ["invoiceMatchesEway", "Invoice Matches E-Way"],
    ["vehicleNumber", "Vehicle No."],
    ["vehicleNumberMatch", "Vehicle No. Match"],
    ["productMatchesInvoice", "Product Matches Invoice"],
    ["productMatchesEway", "Product Matches E-Way"],
    ["fssaiLicenseApplicable", "FSSAI Applicable"],
    ["fssaiFssaiNumber", "FSSAI No."],
    ["fssaiParty", "FSSAI Party"],
    ["coaAvailable", "COA Available"],
    ["coaDetails", "COA Details"],
    ["coaFile", "COA File URL"],
    ["gstNumberSeller", "Seller GSTIN"],
    ["gstNumberBuyer", "Buyer GSTIN"],
    ["transporterReceiptMatch", "Transporter Receipt Match"],
    ["transporterName", "Transporter Name"],
    ["transporterGst", "Transporter GSTIN"],
    ["driverName", "Driver Name"],
    ["driverPhone", "Driver Phone"],
    ["driverPhoto", "Driver Photo URL"],
    ["gateOpeningVideo", "Gate Opening Video URL"],
    ["productPhoto", "Product Photo URL"],
    ["productVideo", "Product Video URL"],
    ["remarks", "Remarks"],
    ["remarkHistory", "Remarks History", (e) => fmtRemarkHistory(e.remarkHistory)],
    ["hasUnreadRemark", "Has Unread Remark"],
    ["createdByName", "Created By"],
    ["createdAt", "Created At", (e) => fmtExcelDate(e.createdAt)],
    ["updatedAt", "Updated At", (e) => fmtExcelDate(e.updatedAt)],
  ],
  entry: [
    ["stockEntryId", "Stock Entry ID"],
    ["entryDate", "Entry Date"],
    ["invoiceNumber", "Invoice No."],
    ["invoiceDate", "Invoice Date"],
    ["billFrom", "Bill From"],
    ["billTo", "Bill To"],
    ["productName", "Product Name"],
    ["batchNumber", "Batch No."],
    ["warehouseLocation", "Warehouse Location"],
    ["hsnCode", "HSN Code"],
    ["vehicleNumber", "Vehicle No."],
    ["totalBilledQty", "Total Billed Qty (kg)"],
    ["approvedQty", "Approved Qty (kg)"],
    ["rejectedQty", "Rejected Qty (kg)"],
    ["rejectionReason", "Rejection Reason"],
    ["rejectedItemPhoto", "Rejected Item Photo URL"],
    ["rejectedItemVideo", "Rejected Item Video URL"],
    ["currency", "Currency"],
    ["exchangeRate", "Exchange Rate"],
    ["amountPerKg", "Amount per Kg"],
    ["productAmount", "Product Amount"],
    ["tdsApplicable", "TDS Applicable"],
    ["tdsAmount", "TDS Amount"],
    ["productAmountAfterTds", "Product Amount After TDS"],
    ["gstAmount", "GST Amount"],
    ["totalAmountWithGst", "Total Amount With GST"],
    ["expenseAmount", "Expense Amount (INR)"],
    ["expenseReason", "Expense Reason"],
    ["witnessName", "Witness Name"],
    ["witnessPhone", "Witness Phone"],
    ["otherPartyRole", "Other Party Role"],
    ["otherPartyName", "Other Party Name"],
    ["otherPartyPhone", "Other Party Phone"],
    ["gateEntryRef", "Gate Entry Ref"],
    ["remarks", "Remarks"],
    ["remarkHistory", "Remarks History", (e) => fmtRemarkHistory(e.remarkHistory)],
    ["hasUnreadRemark", "Has Unread Remark"],
    ["createdByName", "Created By"],
    ["createdAt", "Created At", (e) => fmtExcelDate(e.createdAt)],
    ["updatedAt", "Updated At", (e) => fmtExcelDate(e.updatedAt)],
  ],
  exit: [
    ["stockExitId", "Stock Exit ID"],
    ["exitDate", "Exit Date"],
    ["invoiceDocNumber", "Invoice No."],
    ["ewayBillApplicable", "E-Way Bill Applicable"],
    ["ewayBillNumber", "E-Way Bill No."],
    ["productName", "Product Name"],
    ["batchNumber", "Batch No."],
    ["warehouseLocation", "Warehouse Location"],
    ["qtyDispatched", "Qty Dispatched (kg)"],
    ["packagingType", "Packaging Type"],
    ["destination", "Destination"],
    ["buyerName", "Buyer Name"],
    ["buyerCompanyName", "Buyer Company Name"],
    ["buyerPhone", "Buyer Phone"],
    ["buyerGst", "Buyer GSTIN"],
    ["buyerFssaiNumber", "Buyer FSSAI No."],
    ["currency", "Currency"],
    ["exchangeRate", "Exchange Rate"],
    ["amountPerKg", "Amount per Kg"],
    ["productAmount", "Product Amount"],
    ["tdsApplicable", "TDS Applicable"],
    ["tdsAmount", "TDS Amount"],
    ["productAmountAfterTds", "Product Amount After TDS"],
    ["gstAmount", "GST Amount"],
    ["totalAmountWithGst", "Total Amount With GST"],
    ["totalValue", "Total Value"],
    ["expenseAmount", "Expense Amount (INR)"],
    ["expenseReason", "Expense Reason"],
    ["transportMode", "Transport Mode"],
    ["transporterName", "Transporter Name"],
    ["vehicleNumber", "Vehicle No."],
    ["driverName", "Driver Name"],
    ["driverPhone", "Driver Phone"],
    ["driverId", "Driver ID"],
    ["vehiclePhoto", "Vehicle Photo URL", (e) => e.vehiclePhoto || e.exitPhoto],
    ["itemPhoto", "Item Photo URL"],
    ["itemVideo", "Item Video URL", (e) => e.itemVideo || e.exitVideo],
    ["gateEntryRef", "Gate Entry Ref"],
    ["stockEntryRef", "Stock Entry Ref"],
    ["remarks", "Remarks"],
    ["remarkHistory", "Remarks History", (e) => fmtRemarkHistory(e.remarkHistory)],
    ["hasUnreadRemark", "Has Unread Remark"],
    ["createdByName", "Created By"],
    ["createdAt", "Created At", (e) => fmtExcelDate(e.createdAt)],
    ["updatedAt", "Updated At", (e) => fmtExcelDate(e.updatedAt)],
  ],
};

/* ── Product Inventory Summary Card ─────────────────────────────────── */
function ProductInventoryCard({ product, summaryData, onSetTab, purchaseCurrency = '₹', salesCurrency = '₹', activeTab }) {
  const s = summaryData || { received: 0, exited: 0, purchaseValue: 0, purchaseValueInr: 0, purchaseExpense: 0, salesValue: 0, salesValueInr: 0, salesExpense: 0 };

  const totalReceived = roundQty(s.received);
  const totalExited   = roundQty(s.exited);

  const isPureUsdPurchase = Array.isArray(s.purchaseCurrencies)
    ? (s.purchaseCurrencies.length === 1 && s.purchaseCurrencies[0] === 'USD')
    : purchaseCurrency === '$';
  const isPureUsdSales = Array.isArray(s.salesCurrencies)
    ? (s.salesCurrencies.length === 1 && s.salesCurrencies[0] === 'USD')
    : salesCurrency === '$';

  const displayPurchaseCurr = isPureUsdPurchase ? '$' : '₹';
  const displaySalesCurr = isPureUsdSales ? '$' : '₹';

  const totalPurchaseValueInr = Number(s.purchaseValueInr ?? s.purchaseValue) || 0;
  const totalSalesValueInr = Number(s.salesValueInr ?? s.salesValue) || 0;
  const totalPurchaseValue = isPureUsdPurchase ? (Number(s.purchaseValue) || 0) : totalPurchaseValueInr;
  const totalSalesValue = isPureUsdSales ? (Number(s.salesValue) || 0) : totalSalesValueInr;
  const totalPurchaseExpense = Number(s.purchaseExpense) || 0;
  const totalSalesExpense = Number(s.salesExpense) || 0;
  const totalCombinedExpense = round2(totalPurchaseExpense + totalSalesExpense);

  const totalPurchaseBaseInr = Number(s.purchaseBaseInr ?? totalPurchaseValueInr) || 0;
  const totalSalesBaseInr = Number(s.salesBaseInr ?? totalSalesValueInr) || 0;
  const avgCostPerKgInr = totalReceived > 0 ? totalPurchaseBaseInr / totalReceived : 0;
  const cogsInr = totalExited * avgCostPerKgInr;
  const profitLossInr = round2(totalSalesBaseInr - cogsInr - totalCombinedExpense);

  const missingRates = (Number(s.missingPurchaseRateCount) || 0) + (Number(s.missingSalesRateCount) || 0) > 0;
  const legacyMissingRate = (isPureUsdPurchase && totalPurchaseValue > 0 && totalPurchaseValueInr === 0) || (isPureUsdSales && totalSalesValue > 0 && totalSalesValueInr === 0);
  const hasMissingRate = missingRates || legacyMissingRate;

  const netBalance    = roundQty(totalReceived - totalExited);
  const isLow         = netBalance > 0 && netBalance < totalReceived * 0.2;
  const isEmpty       = netBalance <= 0;

  const balanceColor = isEmpty ? "text-red-600" : isLow ? "text-amber-600" : "text-emerald-600";
  const balanceBg    = isEmpty ? "from-red-50 to-orange-50 border-red-100" : isLow ? "from-amber-50 to-yellow-50 border-amber-100" : "from-emerald-50 to-teal-50 border-emerald-100";
  const StatusIcon   = isEmpty ? AlertTriangle : isLow ? AlertTriangle : CheckCircle2;
  const statusMsg    = isEmpty ? "Out of Stock" : isLow ? "Low Stock" : "In Stock";
  const statusColor  = isEmpty ? "text-red-500" : isLow ? "text-amber-500" : "text-emerald-500";

  return (
    <div className={`rounded-2xl border bg-gradient-to-r ${balanceBg} p-4`} style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center shadow-sm">
            <Boxes size={15} className="text-gray-600" />
          </div>
          <div>
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Product Inventory</p>
            <h3 className="text-sm font-bold text-gray-900 leading-tight">{product}</h3>
          </div>
        </div>
        <span className={`flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 bg-white rounded-full shadow-sm ${statusColor}`}>
          <StatusIcon size={10} />{statusMsg}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {/* Total Received */}
        <div 
          onClick={() => onSetTab("entry")}
          className={`rounded-xl p-3 text-center shadow-sm border cursor-pointer transition-all active:scale-[0.98] ${
            activeTab === "entry" || activeTab === "approved" || activeTab === "rejected"
              ? "bg-emerald-50 border-emerald-400 ring-2 ring-emerald-200 shadow-emerald-100" 
              : "bg-white border-emerald-100 hover:shadow-md hover:border-emerald-300"
          }`}
        >
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center mx-auto mb-1.5 ${activeTab === "entry" || activeTab === "approved" || activeTab === "rejected" ? "bg-emerald-500 text-white shadow-inner" : "bg-emerald-100"}`}>
            <ArrowUpCircle size={13} className={activeTab === "entry" || activeTab === "approved" || activeTab === "rejected" ? "text-white" : "text-emerald-600"} />
          </div>
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide mb-0.5">Total Stock In</p>
          <p className="text-base font-bold text-emerald-700 leading-tight">
            {totalReceived > 0 ? totalReceived.toLocaleString() : "0"}
            <span className="text-[9px] font-semibold text-emerald-500 ml-0.5">kg</span>
          </p>
          <p className="text-[9px] text-gray-400 mt-0.5">{s.entryCount || 0} entr{(s.entryCount || 0) === 1 ? "y" : "ies"}</p>
        </div>

        {/* Total Exited */}
        <div 
          onClick={() => onSetTab("exit")}
          className={`rounded-xl p-3 text-center shadow-sm border cursor-pointer transition-all active:scale-[0.98] ${
            activeTab === "exit"
              ? "bg-orange-50 border-orange-400 ring-2 ring-orange-200 shadow-orange-100"
              : "bg-white border-orange-100 hover:shadow-md hover:border-orange-300"
          }`}
        >
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center mx-auto mb-1.5 ${activeTab === "exit" ? "bg-orange-500 text-white shadow-inner" : "bg-orange-100"}`}>
            <ArrowDownCircle size={13} className={activeTab === "exit" ? "text-white" : "text-orange-500"} />
          </div>
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide mb-0.5">Total Stock Out</p>
          <p className="text-base font-bold text-orange-600 leading-tight">
            {totalExited > 0 ? totalExited.toLocaleString() : "0"}
            <span className="text-[9px] font-semibold text-orange-400 ml-0.5">kg</span>
          </p>
          <p className="text-[9px] text-gray-400 mt-0.5">{s.exitCount || 0} exit{(s.exitCount || 0) === 1 ? "" : "s"}</p>
        </div>

        {/* Net Balance */}
        <div className="bg-white rounded-xl p-3 text-center shadow-sm border border-blue-100">
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center mx-auto mb-1.5 ${
            isEmpty ? "bg-red-100" : isLow ? "bg-amber-100" : "bg-blue-100"
          }`}>
            <Scale size={13} className={isEmpty ? "text-red-500" : isLow ? "text-amber-500" : "text-blue-600"} />
          </div>
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide mb-0.5">Stock Availability</p>
          <p className={`text-base font-bold leading-tight ${balanceColor}`}>
            {netBalance > 0 ? netBalance.toLocaleString() : "0"}
            <span className="text-[9px] font-semibold ml-0.5">kg</span>
          </p>
          <p className="text-[9px] text-gray-400 mt-0.5">remaining</p>
        </div>
      </div>

      {/* Progress bar */}
      {totalReceived > 0 && (
        <div className="mt-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[9px] text-gray-400 font-medium">Stock utilisation</span>
            <span className="text-[9px] font-bold text-gray-500">
              {Math.min(100, Math.round((totalExited / totalReceived) * 100))}% dispatched
            </span>
          </div>
          <div className="h-1.5 bg-white rounded-full overflow-hidden shadow-inner">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isEmpty ? "bg-red-400" : isLow ? "bg-amber-400" : "bg-emerald-400"
              }`}
              style={{ width: `${Math.min(100, Math.round((totalExited / totalReceived) * 100))}%` }}
            />
          </div>
        </div>
      )}

      {/* Financial Summary */}
      <div className="mt-3 pt-3 border-t border-black/5 grid grid-cols-1 sm:grid-cols-3 gap-2">
        <div className="bg-white/50 rounded-lg p-2 border border-black/5 flex flex-col justify-center text-center">
          <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1.5 border-b border-black/5 pb-1">Purchase Details ({totalReceived} kg)</p>
          <div className="flex justify-between items-center px-2 py-1.5 mt-1 bg-emerald-50/50 rounded border border-emerald-100/50">
            <span className="text-xs text-gray-800 font-bold">Total Purchase:</span>
            <div className="flex flex-col text-right">
              <span className="text-sm text-emerald-800 font-bold">{displayPurchaseCurr}{totalPurchaseValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              {isPureUsdPurchase && totalPurchaseValueInr > 0 && (
                <span className="text-[10px] text-emerald-600 font-semibold">(₹{totalPurchaseValueInr.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })})</span>
              )}
            </div>
          </div>
          <div className="flex justify-between items-center px-1 py-0.5 mt-1">
            <span className="text-[10px] font-bold text-gray-500"><span className="text-red-500">Expense:</span></span>
            <span className="text-xs text-gray-700 font-bold">₹{totalPurchaseExpense.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
        </div>

        <div className="bg-white/50 rounded-lg p-2 border border-black/5 flex flex-col justify-center text-center">
          <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1.5 border-b border-black/5 pb-1">Sales Details ({totalExited} kg)</p>
          <div className="flex justify-between items-center px-2 py-1.5 mt-1 bg-blue-50/50 rounded border border-blue-100/50">
            <span className="text-xs text-gray-800 font-bold">Total Sales:</span>
            <div className="flex flex-col text-right">
              <span className="text-sm text-blue-800 font-bold">{displaySalesCurr}{totalSalesValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              {isPureUsdSales && totalSalesValueInr > 0 && (
                <span className="text-[10px] text-blue-600 font-semibold">(₹{totalSalesValueInr.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })})</span>
              )}
            </div>
          </div>
          <div className="flex justify-between items-center px-1 py-0.5 mt-1">
            <span className="text-[10px] font-bold text-gray-500"><span className="text-red-500">Expense:</span></span>
            <span className="text-xs text-gray-700 font-bold">₹{totalSalesExpense.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
        </div>

        <div className={`flex flex-col justify-center text-center rounded-lg p-2 border ${profitLossInr >= 0 ? "bg-emerald-50 border-emerald-100" : "bg-red-50 border-red-100"}`}>
          <p className={`text-xs font-bold uppercase tracking-wider ${profitLossInr >= 0 ? "text-emerald-600" : "text-red-600"}`}>
            {profitLossInr >= 0 ? "Profit" : "Loss"}
          </p>
          <p className="text-[10px] text-gray-500 font-medium mb-1 border-b border-black/5 pb-1">(on {totalExited} kg · excl. GST/TDS, after expenses)</p>
          {hasMissingRate ? (
            <p className="text-[10px] font-bold text-red-500 mt-1">Exchange Rate Missing ({(Number(s.missingPurchaseRateCount) || 0) + (Number(s.missingSalesRateCount) || 0) || "1+"} USD entr{((Number(s.missingPurchaseRateCount) || 0) + (Number(s.missingSalesRateCount) || 0)) === 1 ? "y" : "ies"})</p>
          ) : (
            <p className={`text-base font-bold ${profitLossInr >= 0 ? "text-emerald-700" : "text-red-700"} mt-1`}>
              ₹{Math.abs(profitLossInr).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          )}
          <div className="flex justify-between items-center px-1 py-0.5 mt-2 border-t border-black/5 pt-1">
            <span className="text-[10px] font-bold text-gray-500">Total <span className="text-red-500">Expense:</span></span>
            <span className="text-xs text-gray-700 font-bold">₹{totalCombinedExpense.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
          {netBalance > 0 && (
            <p className="text-xs font-bold text-gray-700 mt-2 pt-1.5 border-t border-black/5">
              + {netBalance.toLocaleString()} kg item remaining
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Product Filter Strip ────────────────────────────────────────────── */
function ProductFilterStrip({ products, activeProduct, onSelect, stockEntries, stockExits }) {
  const scrollRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeft(scrollLeft > 0);
    setShowRight(scrollLeft < scrollWidth - clientWidth - 2);
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener("resize", handleScroll);
    return () => window.removeEventListener("resize", handleScroll);
  }, [products, handleScroll]);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === "left" ? -250 : 250, behavior: "smooth" });
      setTimeout(handleScroll, 350); // check after animation
    }
  };

  if (products.length === 0) return null;

  return (
    <div className="relative flex items-center group mb-2">
      {showLeft && (
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 z-10 p-1 bg-gradient-to-r from-white via-white to-transparent text-gray-500 hover:text-black h-full flex items-center justify-start pr-6 cursor-pointer"
        >
          <div className="bg-white rounded-full shadow-md border border-gray-100 p-0.5">
            <ChevronLeft size={14} />
          </div>
        </button>
      )}

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex items-center gap-2 overflow-x-auto pb-1 w-full"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {/* All Products chip */}
        <button
          onClick={() => onSelect(null)}
          className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
            !activeProduct
              ? "bg-gray-900 text-white border-gray-900 shadow-md"
              : "bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:text-gray-700"
          }`}
        >
          <Layers size={10} />
          All Products
          <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${
            !activeProduct ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
          }`}>{products.length}</span>
        </button>

        {/* Product chips */}
        {products.map(p => {
          const isActive = activeProduct === p;
          return (
            <button
              key={p}
              onClick={() => onSelect(p)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
                isActive
                  ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-100"
                  : "bg-white text-gray-600 border-gray-200 hover:border-blue-200 hover:text-blue-600 hover:bg-blue-50"
              }`}
            >
              <span className="max-w-[160px] truncate">{p}</span>
            </button>
          );
        })}
      </div>

      {showRight && (
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 z-10 p-1 bg-gradient-to-l from-white via-white to-transparent text-gray-500 hover:text-black h-full flex items-center justify-end pl-6 cursor-pointer"
        >
          <div className="bg-white rounded-full shadow-md border border-gray-100 p-0.5">
            <ChevronRight size={14} />
          </div>
        </button>
      )}
    </div>
  );
}

export default function StockPage() {
  const [tab, setTab]   = useState("gate");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [gateEntries,  setGateEntries]  = useState([]);
  const [stockEntries, setStockEntries] = useState([]);
  const [stockExits,   setStockExits]   = useState([]);
  const [modal,       setModal]       = useState(null);
  const [editEntry,   setEditEntry]   = useState(null);
  const [detailEntry, setDetailEntry] = useState(null);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo,   setDateTo]   = useState("");
  const [page,     setPage]     = useState(1);
  const [gateCols,  setGateCols]  = useState(() => initCols(GATE_COLS));
  const [entryCols, setEntryCols] = useState(() => initCols(ENTRY_COLS));
  const [exitCols,  setExitCols]  = useState(() => initCols(EXIT_COLS));
  const [showFilters, setShowFilters] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isExportingSummary, setIsExportingSummary] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [activeProduct, setActiveProduct] = useState(null);
  const [showProductFilter, setShowProductFilter] = useState(false);
  const [stockSummary, setStockSummary] = useState({});
  useEffect(() => {
    try {
      setCurrentUser(JSON.parse(localStorage.getItem("crm_user") || "{}"));
    } catch {}
  }, []);

  useEffect(() => {
    const checkModal = () => {
      if (loading || (!gateEntries.length && !stockEntries.length && !stockExits.length)) return;
      
      const stored = localStorage.getItem('openStockModal');
      if (stored) {
        try {
          const { tab: qTab, id: qId } = JSON.parse(stored);
          let entry = null;
          if (qTab === 'gate') entry = gateEntries.find(e => e.gateEntryId === qId || e.id === qId);
          else if (qTab === 'entry') entry = stockEntries.find(e => e.stockEntryId === qId || e.id === qId);
          else if (qTab === 'exit') entry = stockExits.find(e => e.stockExitId === qId || e.id === qId);

          if (entry) {
            setDetailEntry({ entry, type: qTab });
            localStorage.removeItem('openStockModal');
          }
        } catch (err) {}
      }
    };

    checkModal();
    window.addEventListener('checkStockModal', checkModal);
    return () => window.removeEventListener('checkStockModal', checkModal);
  }, [gateEntries, stockEntries, stockExits, loading]);

  const managerRoles = [
    "Super Admin",
    "Founder & CEO",
    "Director",
    "Branch Manager",
    "Manager",
    "Team Manager",
    "Assistant Manager",
  ];
  const isManager = managerRoles.includes(currentUser?.roleName);
  const isViewer = currentUser?.roleName === "Stock Viewer";
  const canEdit = isManager || !isViewer;

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [geRes, seRes, sxRes, sumRes] = await Promise.all([
        api.get("/api/stock/gate-entries", { params: { limit: 500 } }),
        api.get("/api/stock/entries",      { params: { limit: 500 } }),
        api.get("/api/stock/exits",        { params: { limit: 500 } }),
        api.get("/api/stock/summary"),
      ]);
      setGateEntries(geRes.data?.entries || []);
      setStockEntries(seRes.data?.entries || []);
      setStockExits(sxRes.data?.entries || []);
      setStockSummary(sumRes.data?.summary || {});
    } catch { /* silent */ }
    setLoading(false);
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);
  useEffect(() => { setPage(1); setSelectedIds([]); }, [tab, search, dateFrom, dateTo]);
  // Note: activeProduct is intentionally NOT reset on tab change so users can track a product's lifecycle across Gate/Entry/Exit tabs.

  // ── Compute all unique products (case-insensitive) across all collections ──
  const allProducts = React.useMemo(() => {
    const seen = new Map(); // lowercase key → first-seen display name
    [...gateEntries, ...stockEntries, ...stockExits].forEach(e => {
      const n = (e.productName || "").trim();
      if (n && !seen.has(n.toLowerCase())) seen.set(n.toLowerCase(), n);
    });
    return [...seen.values()].sort((a, b) => a.localeCompare(b));
  }, [gateEntries, stockEntries, stockExits]);

  const filter = (list, dateKey = "entryDate") =>
    list.filter(e => {
      const d = toDateStr(e[dateKey] || e.createdAt);
      if (dateFrom && d < dateFrom) return false;
      if (dateTo   && d > dateTo)   return false;
      // Product filter
      if (activeProduct) {
        const pn = (e.productName || "").trim().toLowerCase();
        if (pn !== activeProduct.toLowerCase()) return false;
      }
      if (search) {
        const q = search.toLowerCase();
        return Object.values(e).some(v => v && String(v).toLowerCase().includes(q));
      }
      return true;
    });

  const sortDesc = (arr, idKey) => arr.sort((a, b) => {
    const idA = a[idKey] || "";
    const idB = b[idKey] || "";
    return idB.localeCompare(idA);
  });

  const fGate    = sortDesc(filter(gateEntries,  "entryDate"), "gateEntryId");
  const fEntries = sortDesc(filter(stockEntries, "entryDate"), "stockEntryId");
  const fExits   = sortDesc(filter(stockExits,   "exitDate"), "stockExitId");

  const kpiGate  = fGate.length;
  const kpiEntry = fEntries.length;
  const kpiExit  = fExits.length;
  const kpiApprv = roundQty(fEntries.reduce((s, e) => s + (Number(e.approvedQty) || 0), 0));
  const kpiRej   = roundQty(fEntries.reduce((s, e) => s + (Number(e.rejectedQty) || 0), 0));

  const baseTab = (tab === "approved" || tab === "rejected") ? "entry" : tab;

  const currentList = 
    tab === "gate" ? fGate : 
    tab === "exit" ? fExits : 
    tab === "approved" ? fEntries.filter(e => (Number(e.approvedQty) || 0) > 0) :
    tab === "rejected" ? fEntries.filter(e => (Number(e.rejectedQty) || 0) > 0) : 
    fEntries;
  const pagedList   = currentList.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const allColDefs = { gate: GATE_COLS, entry: ENTRY_COLS, exit: EXIT_COLS }[baseTab];
  const activeCols = { gate: gateCols, entry: entryCols, exit: exitCols }[baseTab];
  const setActiveCols = { gate: setGateCols, entry: setEntryCols, exit: setExitCols }[baseTab];
  
  const dataTableCols = allColDefs.map(c => ({
    ...c,
    render: (row) => (
      <div className="cursor-pointer" onClick={() => openDetail(row)}>
        <CellValue col={c.key} entry={row} />
      </div>
    )
  }));
  const colDefs = activeCols.map(key => allColDefs.find(c => c.key === key)).filter(Boolean);

  const datesActive = dateFrom || dateTo;
  const addColors   = { gate: "bg-blue-600 hover:bg-blue-700", entry: "bg-emerald-600 hover:bg-emerald-700", exit: "bg-orange-500 hover:bg-orange-600" }[baseTab];
  const addLabel    = baseTab === "gate" ? "Gate Entry" : baseTab === "entry" ? "Stock Entry" : "Stock Exit";
  const EmptyIcon   = { gate: ClipboardList, entry: PackageCheck, exit: Truck }[baseTab];

  const openDetail = (entry) => setDetailEntry({ entry, type: baseTab });

  const handleBulkDelete = async () => {
    if (!selectedIds.length) return;
    if (!confirm(`Are you sure you want to delete ${selectedIds.length} selected record(s)?`)) return;
    setIsDeleting(true);
    try {
      const endpoint = baseTab === "gate" ? "gate-entries" : baseTab === "entry" ? "entries" : "exits";
      await api.post(`/api/stock/${endpoint}/bulk-delete`, { ids: selectedIds });
      setSelectedIds([]);
      fetchAll();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete records.");
    }
    setIsDeleting(false);
  };

  const handleExportExcel = async () => {
    setIsExporting(true);
    try {
      const cfg = {
        gate:  { endpoint: "gate-entries", idKey: "gateEntryId",  sheet: "Gate Entries",  file: "Gate_Entries" },
        entry: { endpoint: "entries",      idKey: "stockEntryId", sheet: "Stock Entries", file: "Stock_Entries" },
        exit:  { endpoint: "exits",        idKey: "stockExitId",  sheet: "Stock Exits",   file: "Stock_Exits" },
      }[baseTab];

      const seenIds = new Set();
      const allEntries = [];
      let currentPage = 1;
      const batchLimit = 500;
      while (true) {
        const res = await api.get(`/api/stock/${cfg.endpoint}`, {
          params: { limit: batchLimit, page: currentPage },
        });
        if (!res.data) return;
        const batch = res.data.entries || [];
        const total = res.data.total ?? batch.length;
        batch.forEach((item) => {
          const dedupKey = item.id || item[cfg.idKey];
          if (dedupKey) {
            if (seenIds.has(dedupKey)) return;
            seenIds.add(dedupKey);
          }
          allEntries.push(item);
        });
        if (batch.length === 0 || batch.length < batchLimit || currentPage * batchLimit >= total) break;
        currentPage += 1;
      }

      if (!allEntries.length) {
        alert(`No ${cfg.sheet.toLowerCase()} found to export.`);
        return;
      }

      allEntries.sort((a, b) =>
        String(b[cfg.idKey] || "").localeCompare(String(a[cfg.idKey] || ""), undefined, { numeric: true })
      );

      const fieldMap = EXCEL_FIELD_MAPS[baseTab];
      const mappedKeys = new Set(fieldMap.map(([key]) => key));
      const usedLabels = new Set(fieldMap.map(([, label]) => label));
      const ignoredExtraKeys = new Set(["id", "createdBy"]);
      if (baseTab === "gate") {
        ignoredExtraKeys.add("warehouseAddress");
        ignoredExtraKeys.add("importedByOther");
      } else if (baseTab === "exit") {
        ignoredExtraKeys.add("exitPhoto");
        ignoredExtraKeys.add("exitVideo");
      }

      const extraFields = [];
      const extraSeen = new Set();
      allEntries.forEach((item) => {
        Object.keys(item || {}).forEach((k) => {
          if (!mappedKeys.has(k) && !ignoredExtraKeys.has(k) && !extraSeen.has(k)) {
            extraSeen.add(k);
            const label = usedLabels.has(k) ? `${k} (raw)` : k;
            usedLabels.add(label);
            extraFields.push([k, label]);
          }
        });
      });

      const rows = allEntries.map((item) => {
        const row = {};
        fieldMap.forEach(([key, label, getter]) => {
          row[label] = fmtExcelVal(getter ? getter(item) : item[key]);
        });
        extraFields.forEach(([k, label]) => {
          row[label] = fmtExcelVal(item[k]);
        });
        return row;
      });

      const ws = XLSX.utils.json_to_sheet(rows);
      const headers = Object.keys(rows[0]);
      ws["!cols"] = headers.map((h) => {
        let maxLen = h.length;
        for (const r of rows) {
          const lines = String(r[h] ?? "").split("\n");
          for (const line of lines) {
            if (line.length > maxLen) maxLen = line.length;
          }
        }
        return { wch: Math.min(Math.max(maxLen + 2, 12), 45) };
      });

      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, cfg.sheet);
      const dateStamp = new Date().toISOString().split("T")[0];
      XLSX.writeFile(wb, `${cfg.file}_${dateStamp}.xlsx`);
    } catch (err) {
      console.error("Failed to export Excel", err);
      alert("Failed to export Excel file. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportRemainingStock = async () => {
    setIsExportingSummary(true);
    try {
      const res = await api.get("/api/stock/summary");
      if (!res.data) return;
      const summary = res.data.summary || {};
      const productNames = Object.keys(summary).sort((a, b) => a.localeCompare(b));

      if (!productNames.length) {
        alert("No product stock data found to export.");
        return;
      }

      let totalReceived = 0;
      let totalExited = 0;
      let totalRemaining = 0;
      let totalEntries = 0;
      let totalExits = 0;

      const rows = productNames.map((prod, idx) => {
        const s = summary[prod] || {};
        const received = roundQty(s.received);
        const exited = roundQty(s.exited);
        const remaining = s.remaining != null ? roundQty(s.remaining) : roundQty(received - exited);
        const utilisation = received > 0 ? Math.min(100, Math.round((exited / received) * 100)) : 0;
        const status = remaining <= 0 ? "Out of Stock" : remaining < received * 0.2 ? "Low Stock" : "In Stock";
        const entryCount = Number(s.entryCount) || 0;
        const exitCount = Number(s.exitCount) || 0;

        totalReceived += received;
        totalExited += exited;
        totalRemaining += remaining;
        totalEntries += entryCount;
        totalExits += exitCount;

        return {
          "S.No.": idx + 1,
          "Product Name": fmtExcelVal(prod),
          "Total Stock In (kg)": received,
          "Total Stock Out (kg)": exited,
          "Remaining Stock (kg)": remaining,
          "Utilisation (%)": utilisation,
          "Status": status,
          "Entries Count": entryCount,
          "Exits Count": exitCount,
        };
      });

      const roundedReceived = roundQty(totalReceived);
      const roundedExited = roundQty(totalExited);
      const roundedRemaining = roundQty(totalRemaining);

      rows.push({
        "S.No.": "",
        "Product Name": "TOTAL",
        "Total Stock In (kg)": roundedReceived,
        "Total Stock Out (kg)": roundedExited,
        "Remaining Stock (kg)": roundedRemaining,
        "Utilisation (%)": roundedReceived > 0 ? Math.min(100, Math.round((roundedExited / roundedReceived) * 100)) : 0,
        "Status": "",
        "Entries Count": totalEntries,
        "Exits Count": totalExits,
      });

      const ws = XLSX.utils.json_to_sheet(rows);
      const headers = Object.keys(rows[0]);
      ws["!cols"] = headers.map((h) => {
        let maxLen = h.length;
        for (const r of rows) {
          const len = String(r[h] ?? "").length;
          if (len > maxLen) maxLen = len;
        }
        return { wch: Math.min(Math.max(maxLen + 2, 12), 45) };
      });

      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Remaining Stock");
      const dateStamp = new Date().toISOString().split("T")[0];
      XLSX.writeFile(wb, `Remaining_Stock_${dateStamp}.xlsx`);
    } catch (err) {
      console.error("Failed to export remaining stock Excel", err);
      alert("Failed to export remaining stock Excel file. Please try again.");
    } finally {
      setIsExportingSummary(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>

      <div className="bg-white border-b border-gray-100 sticky top-0 z-20">
        <div className="px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-base sm:text-lg font-bold text-gray-900 leading-tight">Stock Management</h1>
            <p className="text-[10px] text-gray-400 hidden sm:block">Gate entry · Inventory · Dispatch</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowFilters(v => !v)}
              className={`sm:hidden p-2 rounded-xl border text-xs transition-colors cursor-pointer ${
                showFilters || datesActive ? "border-blue-300 text-blue-600 bg-blue-50" : "border-gray-200 text-gray-500"
              }`}
            >
              <Filter size={14} />
            </button>
            <div className="hidden sm:flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
              <Calendar size={12} className="text-gray-400" />
              <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)}
                className="bg-transparent text-xs focus:outline-none text-gray-600 w-[115px]" />
              <span className="text-gray-300 text-xs font-medium">→</span>
              <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)}
                className="bg-transparent text-xs focus:outline-none text-gray-600 w-[115px]" />
              {datesActive && (
                <button onClick={() => { setDateFrom(""); setDateTo(""); }}
                  className="p-0.5 rounded text-gray-400 hover:text-red-500 cursor-pointer transition-colors">
                  <X size={11} />
                </button>
              )}
            </div>
            <button onClick={handleExportRemainingStock} disabled={isExportingSummary}
              className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
              title="Download Remaining Stock Excel (All Products)">
              <Download size={13} />
              <span className="hidden sm:inline">{isExportingSummary ? "Exporting..." : "Remaining Stock"}</span>
              <span className="sm:hidden">{isExportingSummary ? "..." : "Stock"}</span>
            </button>
            <button onClick={fetchAll} disabled={loading}
              className="p-2.5 rounded-xl border border-gray-200 text-gray-400 hover:text-gray-700 hover:border-gray-300 transition-colors cursor-pointer">
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            </button>
            {canEdit && (
              <button onClick={() => setModal(tab)}
                className={`sm:hidden flex items-center gap-1 px-3 py-2 ${addColors} text-white text-xs font-bold rounded-xl cursor-pointer transition-colors`}>
                <Plus size={13} />
              </button>
            )}
          </div>
        </div>
        {showFilters && (
          <div className="sm:hidden border-t border-gray-100 px-4 py-3">
            <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5">
              <Calendar size={12} className="text-gray-400 flex-shrink-0" />
              <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)}
                className="bg-transparent text-xs focus:outline-none text-gray-600 flex-1" />
              <span className="text-gray-300 text-xs">→</span>
              <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)}
                className="bg-transparent text-xs focus:outline-none text-gray-600 flex-1" />
              {datesActive && (
                <button onClick={() => { setDateFrom(""); setDateTo(""); }}
                  className="p-0.5 text-gray-400 hover:text-red-500 cursor-pointer">
                  <X size={11} />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="px-3 sm:px-6 py-2 sm:py-3 space-y-2 mx-auto">

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
          <KpiCard icon={ClipboardList} label="Gate Entries"  value={kpiGate}  color="blue"
            active={tab === "gate"}  onClick={() => setTab("gate")} />
          <KpiCard icon={PackageCheck}  label="Stock Entries" value={kpiEntry} color="green"
            active={tab === "entry"} onClick={() => setTab("entry")} />
          <KpiCard icon={Truck}         label="Stock Exits"   value={kpiExit}  color="orange"
            active={tab === "exit"}  onClick={() => setTab("exit")} />
          <KpiCard icon={BarChart3}     label="Approved"      value={`${kpiApprv.toLocaleString()} kg`} color="green" sub="approved qty" 
            active={tab === "approved"} onClick={() => { setTab("approved"); setPage(1); }} />
          <KpiCard icon={AlertTriangle} label="Rejected"      value={`${kpiRej.toLocaleString()} kg`}   color="red"   sub="rejected qty" 
            active={tab === "rejected"} onClick={() => { setTab("rejected"); setPage(1); }} />
        </div>

        {/* ── Product Filter Strip (always visible) ────────────────────────── */}
        {allProducts.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 sm:p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-blue-50 rounded-md flex items-center justify-center flex-shrink-0">
                <Filter size={12} className="text-blue-600" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-gray-800 tracking-wide mt-1">
                  Select a Product to Filter Data
                </h3>
              </div>
              {activeProduct && (
                <button
                  onClick={() => { setActiveProduct(null); setPage(1); }}
                  className="ml-auto text-[10px] font-bold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg cursor-pointer transition-colors flex items-center gap-1 shadow-sm"
                >
                  <X size={10} /> Clear Filter
                </button>
              )}
            </div>
            <ProductFilterStrip
              products={allProducts}
              activeProduct={activeProduct}
              onSelect={(p) => { setActiveProduct(p); setPage(1); setSelectedIds([]); }}
              stockEntries={stockEntries}
              stockExits={stockExits}
            />
          </div>
        )}

        {/* ── Product Inventory Summary (shown when product is selected) ── */}
        {activeProduct && (
          <ProductInventoryCard
            product={activeProduct}
            summaryData={stockSummary[activeProduct.trim().toUpperCase()]}
            onSetTab={setTab}
            activeTab={tab}
            purchaseCurrency={
              (stockEntries.find(e => (e.productName || "").trim().toUpperCase() === activeProduct.trim().toUpperCase())?.currency === 'USD') ? '$' : '₹'
            }
            salesCurrency={
              (stockExits.find(e => (e.productName || "").trim().toUpperCase() === activeProduct.trim().toUpperCase())?.currency === 'USD') ? '$' : '₹'
            }
          />
        )}

        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">

          {/* Toolbar */}
          <div className="flex items-center gap-2 px-3 sm:px-4 py-3 border-b border-gray-100">
            <div className="relative flex-1">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text"
                placeholder={`Search ${baseTab === "gate" ? "gate entries" : baseTab === "entry" ? "stock entries" : "stock exits"}…`}
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-colors"
              />
            </div>
            <button onClick={handleExportExcel} disabled={isExporting}
              className="flex items-center gap-1.5 h-9 px-3 sm:px-4 bg-white border border-gray-200 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 text-gray-700 text-xs font-bold rounded-xl cursor-pointer transition-colors disabled:opacity-50 whitespace-nowrap">
              <Download size={13} />
              <span className="hidden sm:inline">{isExporting ? "Exporting..." : "Export Excel"}</span>
              <span className="sm:hidden">{isExporting ? "..." : "Excel"}</span>
            </button>
            {isManager && selectedIds.length > 0 && (
              <button onClick={handleBulkDelete} disabled={isDeleting}
                className="hidden sm:flex items-center gap-1.5 h-9 px-4 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl cursor-pointer transition-colors disabled:opacity-50">
                {isDeleting ? "Deleting..." : `Delete Selected (${selectedIds.length})`}
              </button>
            )}
            {canEdit && (
              <button onClick={() => setModal(tab)}
                className={`hidden sm:flex items-center gap-1.5 h-9 px-4 ${addColors} text-white text-xs font-bold rounded-xl cursor-pointer transition-colors`}>
                <Plus size={13} />{addLabel}
              </button>
            )}
          </div>

          <div className="px-3 sm:px-4 py-2 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between flex-wrap gap-1.5">
            <span className="text-[10px] text-gray-400 font-medium">
              {currentList.length} record{currentList.length !== 1 ? "s" : ""}
              {datesActive ? " · date filtered" : ""}
              {activeProduct ? ` · ${activeProduct}` : ""}
              {search ? ` · "${search}"` : ""}
            </span>
            <div className="flex items-center gap-1.5">
              {activeProduct && (
                <button
                  onClick={() => { setActiveProduct(null); setPage(1); }}
                  className="text-[10px] font-semibold text-blue-600 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full flex items-center gap-1 cursor-pointer hover:bg-blue-100 transition-colors"
                >
                  <Boxes size={9} />{activeProduct}<X size={8} className="ml-0.5" />
                </button>
              )}
              {datesActive && (
                <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Calendar size={9} />Date filtered
                </span>
              )}
            </div>
          </div>

          {/* Mobile cards */}
          <div className="sm:hidden">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <RefreshCw size={24} className="text-gray-300 animate-spin" />
                <p className="text-xs text-gray-400">Loading…</p>
              </div>
            ) : pagedList.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <EmptyIcon size={32} className="text-gray-200" />
                <p className="text-sm text-gray-400 font-medium">No records found</p>
                {canEdit && (
                  <button onClick={() => setModal(baseTab)}
                    className={`flex items-center gap-1.5 px-4 py-2 ${addColors} text-white text-xs font-bold rounded-xl cursor-pointer`}>
                    <Plus size={13} />{addLabel}
                  </button>
                )}
              </div>
            ) : (
              <div className="p-3 space-y-2.5">
                {baseTab === "gate"  && pagedList.map(e => <GateCard  key={e.id} e={e} onClick={openDetail} />)}
                {baseTab === "entry" && pagedList.map(e => <EntryCard key={e.id} e={e} onClick={openDetail} />)}
                {baseTab === "exit"  && pagedList.map(e => <ExitCard  key={e.id} e={e} onClick={openDetail} />)}
                
                {/* Mobile Pagination Controls */}
                {currentList.length > PAGE_SIZE && (
                  <div className="flex items-center justify-between pt-2 px-1">
                    <button 
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg disabled:opacity-50 cursor-pointer hover:bg-gray-50"
                    >
                      Previous
                    </button>
                    <span className="text-[10px] text-gray-500 font-medium">
                      Page {page} of {Math.ceil(currentList.length / PAGE_SIZE)}
                    </span>
                    <button 
                      onClick={() => setPage(p => p + 1)}
                      disabled={page >= Math.ceil(currentList.length / PAGE_SIZE)}
                      className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg disabled:opacity-50 cursor-pointer hover:bg-gray-50"
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="hidden sm:block">
            <DataTable
              columns={dataTableCols}
              data={currentList}
              loading={loading}
              columnPicker={{
                allColumns: allColDefs,
                selected: activeCols,
                onSelect: setActiveCols
              }}
              selection={isManager ? {
                selectedIds,
                onSelectChange: setSelectedIds
              } : null}
            />
          </div>
        </div>
      </div>

      {/* Create Modals */}
      {modal === "gate"  && <GateEntryModal  editEntry={editEntry} onClose={() => { setModal(null); setEditEntry(null); }} onCreated={fetchAll} />}
      {modal === "entry" && <StockEntryModal editEntry={editEntry} onClose={() => { setModal(null); setEditEntry(null); }} onCreated={fetchAll} gateEntries={gateEntries} />} 
      {modal === "exit"  && <StockExitModal  editEntry={editEntry} onClose={() => { setModal(null); setEditEntry(null); }} onCreated={fetchAll} gateEntries={gateEntries} stockEntries={stockEntries} stockExits={stockExits} stockSummary={stockSummary} />}

      {/* Detail Modal */}
      {detailEntry && (
        <DetailModal 
          entry={detailEntry.entry} 
          type={detailEntry.type} 
          onClose={() => setDetailEntry(null)} 
          onEdit={canEdit ? () => {
            setEditEntry(detailEntry.entry);
            setModal(detailEntry.type);
            setDetailEntry(null);
          } : null}
          onAddRemark={async (newRemark) => {
            try {
              const url = detailEntry.type === "gate" ? `/api/stock/gate-entries/${detailEntry.entry.id}` 
                        : detailEntry.type === "entry" ? `/api/stock/entries/${detailEntry.entry.id}` 
                        : `/api/stock/exits/${detailEntry.entry.id}`;
              
              const existingHistory = Array.isArray(detailEntry.entry.remarkHistory)
                ? detailEntry.entry.remarkHistory.join("\n").trim()
                : String(detailEntry.entry.remarkHistory || "").trim();
              const line = `[${new Date().toLocaleDateString()} ${currentUser?.name}]: ${newRemark}`;
              const updatedHistory = existingHistory ? `${existingHistory}\n${line}` : line;

              await api.patch(url, { remarkHistory: updatedHistory, hasUnreadRemark: true });
              setDetailEntry(prev => ({ ...prev, entry: { ...prev.entry, remarkHistory: updatedHistory, hasUnreadRemark: true } }));
              fetchAll();
            } catch (err) {
              console.error("Failed to add remark", err);
              alert("Failed to add remark. Please try again.");
            }
          }}
          onUpdateRemark={async (item, newText) => {
            try {
              const url = detailEntry.type === "gate" ? `/api/stock/gate-entries/${detailEntry.entry.id}` 
                        : detailEntry.type === "entry" ? `/api/stock/entries/${detailEntry.entry.id}` 
                        : `/api/stock/exits/${detailEntry.entry.id}`;

              const updatedLine = item.header ? `${item.header} ${newText}` : newText;
              if (item.source === "remarkHistory") {
                const rawHistory = Array.isArray(detailEntry.entry.remarkHistory)
                  ? detailEntry.entry.remarkHistory.join("\n")
                  : String(detailEntry.entry.remarkHistory || "");
                const lines = rawHistory.split("\n");
                lines[item.index] = updatedLine;
                const updatedHistory = lines.join("\n");
                await api.patch(url, { remarkHistory: updatedHistory });
                setDetailEntry(prev => ({ ...prev, entry: { ...prev.entry, remarkHistory: updatedHistory } }));
              } else {
                const rawRemarks = detailEntry.entry.remarks || "";
                const splitIdx = rawRemarks.indexOf("\n[");
                const origNote = splitIdx !== -1 ? rawRemarks.slice(0, splitIdx) : rawRemarks;
                const histPart = splitIdx !== -1 ? rawRemarks.slice(splitIdx + 1) : "";
                const lines = histPart.split("\n");
                lines[item.index] = updatedLine;
                const updatedRemarks = `${origNote}\n${lines.join("\n")}`;
                await api.patch(url, { remarks: updatedRemarks });
                setDetailEntry(prev => ({ ...prev, entry: { ...prev.entry, remarks: updatedRemarks } }));
              }
              fetchAll();
              return true;
            } catch (err) {
              console.error("Failed to edit remark", err);
              alert(err.response?.data?.message || "Failed to update remark. Please try again.");
              return false;
            }
          }}
          onMarkRemarkDone={async () => {
            try {
              const url = detailEntry.type === "gate" ? `/api/stock/gate-entries/${detailEntry.entry.id}` 
                        : detailEntry.type === "entry" ? `/api/stock/entries/${detailEntry.entry.id}` 
                        : `/api/stock/exits/${detailEntry.entry.id}`;
              
              await api.patch(url, { hasUnreadRemark: false });
              setDetailEntry(prev => ({ ...prev, entry: { ...prev.entry, hasUnreadRemark: false } }));
              fetchAll();
            } catch (err) {
              console.error("Failed to clear remark status", err);
              alert("Failed to update status.");
            }
          }}
        />
      )}
    </div>
  );
}
