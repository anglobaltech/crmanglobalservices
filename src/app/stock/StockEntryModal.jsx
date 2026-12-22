"use client";
import { useState } from "react";
import { X, PackageCheck, AlertTriangle, Camera, Video, Upload, Check } from "lucide-react";
import api from "@/services/api";

const Field = ({ label, children, required }) => (
  <div>
    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
      {label}{required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
    {children}
  </div>
);

const Input = (props) => (
  <input {...props} value={props.value ?? ""}
    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300"
  />
);

const Textarea = (props) => (
  <textarea {...props} value={props.value ?? ""} rows={2}
    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300 resize-none"
  />
);

import { Loader2 } from "lucide-react";
import { storage } from "@/lib/firebase";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });

async function uploadToFirebase(file, path) {
  try {
    const storageRef = ref(storage, path);
    return await new Promise((resolve, reject) => {
      const task = uploadBytesResumable(storageRef, file);
      task.on("state_changed", null, reject, async () => {
        try {
          const url = await getDownloadURL(storageRef);
          resolve(url);
        } catch (err) {
          reject(err);
        }
      });
    });
  } catch (clientErr) {
    console.warn("Client Firebase Storage upload failed, falling back to /api/upload:", clientErr?.message);
    const base64File = await fileToBase64(file);
    const token = typeof window !== "undefined" ? localStorage.getItem("crm_token") : "";
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/upload`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token ? `Bearer ${token}` : "",
      },
      body: JSON.stringify({ base64File, storagePath: path }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to upload file to storage");
    }
    return data.url;
  }
}

const MediaUpload = ({ label, value, onChange, accept, icon: Icon, hint, uploading }) => {
  const isVideo = accept?.includes("video");
  const iconBg = isVideo ? "bg-purple-50 text-purple-500" : "bg-blue-50 text-blue-500";
  return (
    <div>
      {value ? (
        <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-black shadow-sm">
          <div className="flex items-center justify-between px-2 py-1 bg-gray-900">
            <span className="text-[9px] text-gray-400 font-semibold uppercase tracking-wide">{label}</span>
            <button type="button" onClick={() => onChange(null)}
              className="w-5 h-5 bg-white/10 hover:bg-red-500 rounded-full flex items-center justify-center cursor-pointer transition-colors">
              <X size={9} className="text-white" />
            </button>
          </div>
          {isVideo
            ? <video src={value} controls playsInline className="w-full max-h-24 object-contain" />
            : <img src={value} alt={label} className="w-full max-h-24 object-cover" />
          }
        </div>
      ) : (
        <div className="border border-dashed border-gray-200 rounded-xl p-2.5 hover:border-blue-300 bg-white transition-colors">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-7 h-7 ${iconBg} rounded-lg flex items-center justify-center flex-shrink-0`}>
              {uploading ? <Loader2 size={13} className="animate-spin" /> : <Icon size={13} />}
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-gray-600 leading-tight">{label}</p>
              {hint && <p className="text-[9px] text-gray-400 leading-tight mt-0.5">{uploading ? "Uploading to storage..." : hint}</p>}
            </div>
          </div>
          {!uploading && (
            <div className="flex gap-2">
              <label className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors">
                <Camera size={11} className="text-gray-500" />
                <span className="text-[9px] font-semibold text-gray-600">Camera</span>
                <input type="file" accept={accept} capture="environment" className="hidden"
                  onChange={e => { if (e.target.files[0]) onChange(e.target.files[0]); }}
                />
              </label>
              <label className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors">
                <Upload size={11} className="text-gray-500" />
                <span className="text-[9px] font-semibold text-gray-600">Storage</span>
                <input type="file" accept={accept} className="hidden"
                  onChange={e => { if (e.target.files[0]) onChange(e.target.files[0]); }}
                />
              </label>
            </div>
          )}
          {uploading && (
            <div className="flex items-center justify-center py-2">
              <Loader2 size={14} className="animate-spin text-blue-500 mr-2" />
              <span className="text-[10px] text-blue-500 font-semibold">Uploading to Firebase...</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const SectionBlock = ({ num, title, children, color = "emerald" }) => {
  const colors = {
    emerald: "bg-emerald-100 text-emerald-700",
    blue:    "bg-blue-100 text-blue-700",
    amber:   "bg-amber-100 text-amber-700",
    red:     "bg-red-100 text-red-700",
  };
  return (
    <div className="border border-gray-100 rounded-xl p-3.5 space-y-3">
      <p className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
        <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[9px] font-bold ${colors[color]}`}>{num}</span>
        {title}
      </p>
      {children}
    </div>
  );
};

const round2 = (n) => Math.round(((Number(n) || 0) + Number.EPSILON) * 100) / 100;
const roundQty = (n) => Math.round(((Number(n) || 0) + Number.EPSILON) * 1000) / 1000;

export default function StockEntryModal({ editEntry, onClose, onCreated, gateEntries = [] }) {
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState(() => {
    if (editEntry) {
      const storedGstPct = editEntry.gstPercentage != null && editEntry.gstPercentage !== ""
        ? String(editEntry.gstPercentage)
        : (editEntry.gstAmount && editEntry.productAmount && Number(editEntry.productAmount) > 0
            ? String(round2((Number(editEntry.gstAmount) / Number(editEntry.productAmount)) * 100))
            : "");
      return {
        ...editEntry,
        gstPercentage: storedGstPct,
        applyTds: Boolean(editEntry.tdsApplicable),
        currency: editEntry.currency || "INR",
        exchangeRate: editEntry.exchangeRate ?? "",
      };
    }
    return {
      invoiceNumber: "", billFrom: "", billTo: "", productName: "", batchNumber: "",
      totalBilledQty: "", approvedQty: "", rejectedQty: "",
      rejectionReason: "", rejectedItemPhoto: null, rejectedItemVideo: null,
      witnessName: "", witnessPhone: "",
      otherPartyName: "", otherPartyPhone: "", otherPartyRole: "seller",
      gateEntryRef: "",
      warehouseLocation: "",
      entryDate: new Date().toISOString().split("T")[0],
      remarks: "",
      amountPerKg: "",
      gstPercentage: "",
      expenseAmount: "",
      expenseReason: "",
      applyTds: false,
      currency: "INR",
      exchangeRate: "",
    };
  });

  const amountPerKgRaw = form.amountPerKg;
  const hasRate = amountPerKgRaw !== "" && amountPerKgRaw !== null && amountPerKgRaw !== undefined && Number(amountPerKgRaw) > 0;
  const hasLegacyManualAmounts = Boolean(editEntry) && !hasRate && (Number(editEntry.productAmount) > 0 || Number(editEntry.totalAmountWithGst) > 0);
  const amountPerKg = parseFloat(form.amountPerKg) || 0;
  const approvedQty = parseFloat(form.approvedQty) || 0;
  const gstPercentage = form.currency === 'USD' ? 0 : (parseFloat(form.gstPercentage) || 0);
  const exchangeRate = parseFloat(form.exchangeRate) || 0;

  const productAmount = hasLegacyManualAmounts ? (Number(editEntry.productAmount) || 0) : round2(amountPerKg * approvedQty);
  const productAmountInr = form.currency === 'USD' ? (exchangeRate > 0 ? round2(productAmount * exchangeRate) : null) : productAmount;
  const isTdsEligible = productAmountInr !== null && productAmountInr >= 5000000;
  const tdsAmount = hasLegacyManualAmounts
    ? (editEntry.tdsApplicable ? (Number(editEntry.tdsAmount) || 0) : 0)
    : ((isTdsEligible && form.applyTds) ? round2(productAmount * 0.001) : 0);
  const productAmountAfterTds = hasLegacyManualAmounts
    ? (editEntry.productAmountAfterTds != null ? Number(editEntry.productAmountAfterTds) : round2(productAmount - tdsAmount))
    : round2(productAmount - tdsAmount);

  const gstAmount = hasLegacyManualAmounts ? (Number(editEntry.gstAmount) || 0) : round2(productAmount * (gstPercentage / 100));
  const totalAmountWithGst = hasLegacyManualAmounts
    ? (Number(editEntry.totalAmountWithGst) || round2(productAmountAfterTds + gstAmount))
    : round2(productAmountAfterTds + gstAmount);
  const totalAmountWithGstInr = form.currency === 'USD' ? (exchangeRate > 0 ? round2(totalAmountWithGst * exchangeRate) : null) : totalAmountWithGst;

  const set = (key, value) => setForm(f => ({ ...f, [key]: value }));
  const rejected = parseFloat(form.rejectedQty) || 0;

  const [pendingFiles, setPendingFiles] = useState({});

  const handleMediaChange = (key, file) => {
    if (!file) {
      set(key, null);
      setPendingFiles(prev => ({ ...prev, [key]: null }));
      return;
    }
    set(key, URL.createObjectURL(file));
    setPendingFiles(prev => ({ ...prev, [key]: file }));
  };

  const handleSubmit = async () => {
    if (!form.invoiceNumber) { setError("Invoice number is required."); return; }
    if (form.totalBilledQty === "" || form.totalBilledQty === null || form.totalBilledQty === undefined) { setError("Total billed quantity is required."); return; }
    if (form.approvedQty === "" || form.approvedQty === null || form.approvedQty === undefined) { setError("Approved quantity is required."); return; }

    const billed = parseFloat(form.totalBilledQty);
    const approved = parseFloat(form.approvedQty);
    const rejectedAmt = form.rejectedQty === "" || form.rejectedQty === null || form.rejectedQty === undefined ? 0 : parseFloat(form.rejectedQty);

    if (!Number.isFinite(billed) || billed < 0 || !Number.isFinite(approved) || approved < 0 || !Number.isFinite(rejectedAmt) || rejectedAmt < 0) {
      setError("Quantities must be valid non-negative numbers.");
      return;
    }

    if (roundQty(approved + rejectedAmt) > roundQty(billed)) {
      setError(`Invalid Quantities: Approved (${approved}) + Rejected (${rejectedAmt}) exceeds Total Billed Qty (${billed}).`);
      return;
    }

    if (form.currency === "USD" && productAmount > 0 && !(exchangeRate > 0)) {
      setError("Exchange Rate is required for USD entries.");
      return;
    }

    setSaving(true); setError("");

    try {
      setUploading(true);

      const targetId = editEntry
        ? (editEntry.stockEntryId || editEntry.id)
        : (await api.get("/api/stock/next-id?type=entry")).data.id;
      const folder = `stockmanagement/stockentry/${targetId}`;

      const keys = ["rejectedItemPhoto", "rejectedItemVideo"];
      const uploadedUrls = {};

      await Promise.all(
        keys.map(async (key) => {
          const file = pendingFiles[key];
          if (file) {
            const ext = file.name ? file.name.split(".").pop() : (file.type ? file.type.split("/")[1] : "bin");
            const path = `${folder}/${key}.${ext}`;
            uploadedUrls[key] = await uploadToFirebase(file, path);
          }
        })
      );
      setUploading(false);

      const payload = { 
        ...form,
        stockEntryId: targetId,
        amountPerKg: hasRate ? amountPerKg : (form.amountPerKg === "" ? null : parseFloat(form.amountPerKg)),
        gstPercentage: form.currency === 'USD' ? 0 : (form.gstPercentage === "" || form.gstPercentage == null ? null : parseFloat(form.gstPercentage)),
        productAmount: hasLegacyManualAmounts ? (editEntry.productAmount ?? productAmount) : (hasRate ? productAmount : null),
        gstAmount: hasLegacyManualAmounts ? (editEntry.gstAmount ?? gstAmount) : (hasRate ? gstAmount : null),
        totalAmountWithGst: hasLegacyManualAmounts ? (editEntry.totalAmountWithGst ?? totalAmountWithGst) : (hasRate ? totalAmountWithGst : null),
        tdsApplicable: hasLegacyManualAmounts ? Boolean(editEntry.tdsApplicable) : (isTdsEligible ? Boolean(form.applyTds) : false),
        tdsAmount: hasLegacyManualAmounts ? (editEntry.tdsAmount ?? tdsAmount) : (hasRate ? tdsAmount : null),
        productAmountAfterTds: hasLegacyManualAmounts ? (editEntry.productAmountAfterTds ?? productAmountAfterTds) : (hasRate ? productAmountAfterTds : null),
        expenseAmount: form.expenseAmount === "" || form.expenseAmount == null ? null : parseFloat(form.expenseAmount),
        exchangeRate: form.currency === 'USD' ? (exchangeRate > 0 ? exchangeRate : null) : null
      };
      keys.forEach(key => {
        if (uploadedUrls[key]) {
          payload[key] = uploadedUrls[key];
        } else if (pendingFiles[key] === null) {
          payload[key] = null;
        } else if (payload[key] && payload[key].startsWith("blob:")) {
          payload[key] = null;
        }
      });

      if (editEntry) {
        await api.patch(`/api/stock/entries/${editEntry.id}`, payload);
      } else {
        await api.post("/api/stock/entries", payload);
      }
      
      onCreated?.(); onClose();
    } catch (err) {
      setUploading(false);
      setError(err.response?.data?.message || "Failed to save stock entry");
    }
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[200] flex items-end sm:items-center justify-center sm:p-3">
      <div className="bg-white w-full sm:max-w-2xl flex flex-col rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[93vh] sm:max-h-[92vh]">

        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center flex-shrink-0">
              <PackageCheck size={15} className="text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-900">{editEntry ? "Edit Stock Entry" : "New Stock Entry"}</h2>
              <p className="text-[10px] text-gray-400">Invoice, quantities & inspection</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg cursor-pointer text-gray-400">
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">

          <SectionBlock num={1} title="Invoice Details" color="emerald">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Invoice Number" required>
                <Input placeholder="INV-2024-001" value={form.invoiceNumber} onChange={e => set("invoiceNumber", e.target.value)} />
              </Field>
              <Field label="Entry Date">
                <Input type="date" value={form.entryDate} onChange={e => set("entryDate", e.target.value)} />
              </Field>
              <Field label="Bill From" required>
                <Input placeholder="Supplier / sender name" value={form.billFrom} onChange={e => set("billFrom", e.target.value)} />
              </Field>
              <Field label="Bill To">
                <Input placeholder="Recipient / company name" value={form.billTo} onChange={e => set("billTo", e.target.value)} />
              </Field>
              <Field label="Product Name">
                <Input placeholder="Product as per invoice" value={form.productName} onChange={e => set("productName", e.target.value)} />
              </Field>
              <Field label="Lot No / Batch No">
                <Input placeholder="Lot / Batch number" value={form.batchNumber} onChange={e => set("batchNumber", e.target.value)} />
              </Field>
              <Field label="Warehouse Location">
                <Input placeholder="e.g. Rack A1, Section C" value={form.warehouseLocation} onChange={e => set("warehouseLocation", e.target.value)} />
              </Field>
              
              {/* Currency Selection */}
              <Field label="Currency">
                <select
                  value={form.currency || "INR"}
                  onChange={(e) => set("currency", e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="INR">Rupees (₹)</option>
                  <option value="USD">Dollars ($)</option>
                </select>
              </Field>
              
              {form.currency === 'USD' && (
                <Field label="Exchange Rate (1 USD = ? INR)">
                  <Input type="number" min="0" placeholder="e.g. 84" value={form.exchangeRate} onChange={e => set("exchangeRate", e.target.value)} />
                </Field>
              )}
              
              <Field label={`Amount per Kg (${form.currency === 'USD' ? '$' : '₹'})`}>
                <Input type="number" min="0" placeholder="0" value={form.amountPerKg} onChange={e => set("amountPerKg", e.target.value)} />
              </Field>
              <Field label={`Product Amount (${form.currency === 'USD' ? '$' : '₹'})`}>
                <Input type="number" disabled value={productAmount || ""} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs bg-gray-50 focus:outline-none text-gray-500" placeholder="Auto-calculated" />
              </Field>
              {(isTdsEligible && form.applyTds) && (
                <Field label={`Product Amount After TDS (${form.currency === 'USD' ? '$' : '₹'})`}>
                  <Input type="number" disabled value={productAmountAfterTds || ""} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs bg-blue-50 focus:outline-none text-blue-700 font-bold" placeholder="Auto-calculated" />
                </Field>
              )}
              <Field label="GST Percentage (%)">
                <Input type="number" min="0" max="100" placeholder="0" value={form.currency === 'USD' ? "" : form.gstPercentage} disabled={form.currency === 'USD'} onChange={e => set("gstPercentage", e.target.value)} />
              </Field>
              <Field label={`GST Amount (${form.currency === 'USD' ? '$' : '₹'})`}>
                <Input type="number" disabled value={gstAmount ? gstAmount.toFixed(2) : ""} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs bg-gray-50 focus:outline-none text-gray-500" placeholder="Auto-calculated" />
              </Field>
              <Field label={`Total Amount with GST (${form.currency === 'USD' ? '$' : '₹'})`}>
                <Input type="number" disabled value={totalAmountWithGst || ""} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs bg-gray-50 focus:outline-none font-bold text-gray-700" placeholder="Auto-calculated" />
              </Field>
              {form.currency === 'USD' && (
                <Field label="Total Amount in INR (₹)">
                  <Input type="number" disabled value={totalAmountWithGstInr || ""} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs bg-gray-50 focus:outline-none font-bold text-gray-700" placeholder="Auto-calculated" />
                </Field>
              )}
              <Field label="Expense Amount (₹)">
                <Input type="number" min="0" placeholder="0" value={form.expenseAmount} onChange={e => set("expenseAmount", e.target.value)} />
              </Field>
              <Field label="Reason for Expense">
                <Input placeholder="Enter reason" value={form.expenseReason || ""} onChange={e => set("expenseReason", e.target.value)} />
              </Field>
            </div>
            {isTdsEligible && (
              <div className="mt-3 p-3 bg-blue-50 border border-blue-100 rounded-lg flex flex-col gap-1 sm:flex-row sm:items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-blue-900 flex items-center gap-1">
                    <Check size={14} />
                    TDS Applicable
                  </h4>
                  <p className="text-[10px] text-blue-700">
                    Product amount is ₹50 Lakhs or more{form.currency === 'USD' ? ' (INR equivalent)' : ''}. Apply 0.1% TDS?
                  </p>
                </div>
                <label className="flex items-center gap-2 cursor-pointer bg-white px-3 py-1.5 rounded border border-blue-200 hover:bg-blue-50 transition-colors">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 text-blue-600 rounded" 
                    checked={Boolean(form.applyTds)} 
                    onChange={e => set("applyTds", e.target.checked)} 
                  />
                  <span className="text-xs font-bold text-blue-800">
                    Apply TDS {form.applyTds && `(-${form.currency === 'USD' ? '$' : '₹'}${tdsAmount.toFixed(2)})`}
                  </span>
                </label>
              </div>
            )}
          </SectionBlock>

          {/* Quantity */}
          <SectionBlock num={2} title="Quantity & Inspection" color="blue">
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <Field label="Total Billed Qty (in kg)" required>
                <Input type="number" min="0" placeholder="0" value={form.totalBilledQty} onChange={e => set("totalBilledQty", e.target.value)} />
              </Field>
              <Field label="Approved Qty (in kg)" required>
                <Input type="number" min="0" placeholder="0" value={form.approvedQty} onChange={e => set("approvedQty", e.target.value)} />
              </Field>
              <Field label="Rejected Qty (in kg)">
                <Input type="number" min="0" placeholder="0" value={form.rejectedQty} onChange={e => set("rejectedQty", e.target.value)} />
              </Field>
            </div>
            {form.totalBilledQty && (
              <div className="flex flex-wrap gap-3 p-2.5 bg-gray-50 rounded-lg text-[10px] font-semibold">
                <span className="text-gray-600">Total: <span className="text-gray-900">{form.totalBilledQty}</span></span>
                <span className="text-emerald-600">✓ Approved: {form.approvedQty || 0}</span>
                <span className="text-red-500">✗ Rejected: {form.rejectedQty || 0}</span>
              </div>
            )}
            {error && error.includes("Invalid Quantities") && (
              <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg text-[10px] font-semibold text-red-700">
                {error}
              </div>
            )}
          </SectionBlock>

          {rejected > 0 && (
            <div className="p-3.5 border border-red-100 bg-red-30 rounded-xl space-y-3">
              <p className="text-xs font-bold text-red-600 flex items-center gap-1.5">
                <AlertTriangle size={13} /> Rejection Details
              </p>
              <Field label="Reason for Rejection">
                <Textarea placeholder="Describe why items were rejected..." value={form.rejectionReason} onChange={e => set("rejectionReason", e.target.value)} />
              </Field>
              <div className="border-t border-red-100 pt-3">
                <p className="text-[10px] font-bold text-red-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Camera size={11} className="text-red-500" /> Media Evidence
                </p>
                <div className="grid grid-cols-1 gap-2">
                  <MediaUpload
                    label="Rejected Item Photo"
                    icon={Camera}
                    accept="image/*"
                    value={form.rejectedItemPhoto}
                    uploading={uploading}
                    onChange={file => handleMediaChange("rejectedItemPhoto", file)}
                  />
                  <MediaUpload
                    label="Rejected Item Video"
                    icon={Video}
                    accept="video/*"
                    value={form.rejectedItemVideo}
                    uploading={uploading}
                    onChange={file => handleMediaChange("rejectedItemVideo", file)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Witness */}
          <SectionBlock num={3} title="Witness Information" color="amber">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Our Company Witness Name">
                <Input placeholder="Witness from our side" value={form.witnessName} onChange={e => set("witnessName", e.target.value)} />
              </Field>
              <Field label="Our Company Witness Phone">
                <Input placeholder="Contact number" value={form.witnessPhone} onChange={e => set("witnessPhone", e.target.value)} />
              </Field>
            </div>
            <div className="border-t border-gray-200 pt-3 mt-1">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Other Party Witness</p>
                <div className="flex gap-1">
                  {["seller", "buyer", "transporter"].map(r => (
                    <button key={r} type="button" onClick={() => set("otherPartyRole", r)}
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer transition-colors capitalize ${
                        form.otherPartyRole === r ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600"
                      }`}
                    >{r}</button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field label={`${form.otherPartyRole.charAt(0).toUpperCase() + form.otherPartyRole.slice(1)} Witness Name`}>
                  <Input placeholder="Representative name" value={form.otherPartyName} onChange={e => set("otherPartyName", e.target.value)} />
                </Field>
                <Field label={`${form.otherPartyRole.charAt(0).toUpperCase() + form.otherPartyRole.slice(1)} Witness Phone`}>
                  <Input placeholder="Contact number" value={form.otherPartyPhone} onChange={e => set("otherPartyPhone", e.target.value)} />
                </Field>
              </div>
            </div>
          </SectionBlock>

          <Field label="Remarks">
            <Textarea placeholder="Additional notes..." value={form.remarks} onChange={e => set("remarks", e.target.value)} />
          </Field>

          {error && !error.includes("Invalid Quantities") && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">{error}</div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-t border-gray-100 flex-shrink-0">
          <button onClick={onClose} className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer">
            Cancel
          </button>
          <button onClick={handleSubmit} disabled={saving || uploading}
            className="px-5 py-2 bg-emerald-600 text-white text-xs font-semibold rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer disabled:opacity-60 flex items-center gap-1.5"
          >
            {uploading ? <><Loader2 size={11} className="animate-spin" /> Uploading...</> : saving ? "Saving..." : editEntry ? "Update Stock Entry" : "Save Stock Entry"}
          </button>
        </div>
      </div>
    </div>
  );
}
