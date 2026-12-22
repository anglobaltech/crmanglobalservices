"use client";
import { useState, useMemo } from "react";
import { X, TruckIcon, Camera, Video, Upload, CheckCircle2, XCircle, Check } from "lucide-react";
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

const YesNo = ({ value, onChange }) => (
  <div className="flex gap-2 mt-1">
    {[true, false].map((v) => (
      <button
        key={String(v)}
        type="button"
        onClick={() => onChange(value === v ? null : v)}
        className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-all ${
          value === v
            ? v
              ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
              : "bg-red-500 text-white border-red-500 shadow-sm"
            : "bg-white text-gray-500 border-gray-200 hover:border-gray-400"
        }`}
      >
        {v ? <CheckCircle2 size={11} /> : <XCircle size={11} />}
        {v ? "Yes" : "No"}
      </button>
    ))}
  </div>
);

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

const SectionBlock = ({ num, title, children, color = "orange" }) => {
  const colors = {
    orange: "bg-orange-100 text-orange-700",
    blue:   "bg-blue-100 text-blue-700",
    purple: "bg-purple-100 text-purple-700",
    gray:   "bg-gray-100 text-gray-600",
    emerald: "bg-emerald-100 text-emerald-700",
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

export default function StockExitModal({ editEntry, onClose, onCreated, gateEntries = [], stockEntries = [], stockExits = [], stockSummary = {} }) {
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
      buyerName: "", buyerCompanyName: "", buyerPhone: "", buyerGst: "", buyerFssaiNumber: "",
      invoiceDocNumber: "", ewayBillApplicable: null, ewayBillNumber: "",
      productName: "", batchNumber: "", qtyDispatched: "", packagingType: "",
      destination: "", stockEntryRef: "", gateEntryRef: "", warehouseLocation: "",
      transportMode: "transporter", transporterName: "", vehicleNumber: "", driverName: "", driverPhone: "", driverId: "",
      exitDate: new Date().toISOString().split("T")[0], remarks: "",
      vehiclePhoto: null, itemPhoto: null, itemVideo: null,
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
  const qtyDispatched = parseFloat(form.qtyDispatched) || 0;
  const gstPercentage = form.currency === 'USD' ? 0 : (parseFloat(form.gstPercentage) || 0);
  const exchangeRate = parseFloat(form.exchangeRate) || 0;

  const productAmount = hasLegacyManualAmounts ? (Number(editEntry.productAmount) || 0) : round2(amountPerKg * qtyDispatched);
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

  const availableQty = useMemo(() => {
    if (!form.productName) return 0;
    const prod = form.productName.trim().toUpperCase();
    const s = stockSummary[prod] || { received: 0, exited: 0 };

    const totalReceived = Number(s.received) || 0;
    let totalExited = Number(s.exited) || 0;
    if (editEntry && (editEntry.productName || "").trim().toUpperCase() === prod) {
      totalExited -= (Number(editEntry.qtyDispatched) || 0);
    }

    return Math.max(0, roundQty(totalReceived - totalExited));
  }, [form.productName, stockSummary, editEntry]);

  const availableProductOptions = useMemo(() => {
    const map = new Map();
    Object.keys(stockSummary || {}).forEach((name) => {
      const s = stockSummary[name];
      const remaining = roundQty((Number(s.received) || 0) - (Number(s.exited) || 0));
      map.set(name, remaining);
    });
    const fallbackTotals = new Map();
    (stockEntries || []).forEach((e) => {
      const n = (e.productName || "").trim().toUpperCase();
      if (!n || map.has(n)) return;
      fallbackTotals.set(n, (fallbackTotals.get(n) || 0) + (Number(e.approvedQty) || 0));
    });
    (stockExits || []).forEach((e) => {
      const n = (e.productName || "").trim().toUpperCase();
      if (!n || map.has(n)) return;
      fallbackTotals.set(n, (fallbackTotals.get(n) || 0) - (Number(e.qtyDispatched) || 0));
    });
    fallbackTotals.forEach((remaining, name) => map.set(name, roundQty(remaining)));
    return [...map.entries()]
      .map(([name, remaining]) => ({ name, remaining }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [stockSummary, stockEntries, stockExits]);

  const set = (key, value) => setForm(f => ({ ...f, [key]: value }));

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
    if (!form.productName) { setError("Product name is required."); return; }
    if (form.qtyDispatched === "" || form.qtyDispatched === null || form.qtyDispatched === undefined) { setError("Dispatch quantity is required."); return; }
    if (!Number.isFinite(qtyDispatched) || qtyDispatched <= 0) { setError("Dispatch quantity must be a positive number."); return; }

    if (roundQty(qtyDispatched) > roundQty(availableQty)) {
      setError(`Insufficient stock. Only ${availableQty.toFixed(2)} kg of "${form.productName}" is available.`);
      return;
    }

    if (form.currency === "USD" && productAmount > 0 && !(exchangeRate > 0)) {
      setError("Exchange Rate is required for USD exits.");
      return;
    }

    setSaving(true); setError("");

    try {
      setUploading(true);

      const targetId = editEntry
        ? (editEntry.stockExitId || editEntry.id)
        : (await api.get("/api/stock/next-id?type=exit")).data.id;
      const folder = `stockmanagement/stockexit/${targetId}`;

      const keys = ["vehiclePhoto", "itemPhoto", "itemVideo", "exitPhoto", "exitVideo"];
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
        stockExitId: targetId,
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
        await api.patch(`/api/stock/exits/${editEntry.id}`, payload);
      } else {
        await api.post("/api/stock/exits", payload);
      }
      
      onCreated?.(); onClose();
    } catch (err) {
      setUploading(false);
      setError(err.response?.data?.message || "Failed to save stock exit");
    }
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[200] flex items-end sm:items-center justify-center sm:p-3">
      <div className="bg-white w-full sm:max-w-2xl flex flex-col rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[93vh] sm:max-h-[92vh]">

        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center flex-shrink-0">
              <TruckIcon size={15} className="text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-900">{editEntry ? "Edit Stock Exit" : "New Stock Exit"}</h2>
              <p className="text-[10px] text-gray-400">Record goods leaving the warehouse</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg cursor-pointer text-gray-400">
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">

          {/* Buyer Details */}
          <SectionBlock num={1} title="Buyer Details" color="blue">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Buyer Name">
                <Input placeholder="Buyer name" value={form.buyerName} onChange={e => set("buyerName", e.target.value)} />
              </Field>
              <Field label="Company Name">
                <Input placeholder="Company name" value={form.buyerCompanyName} onChange={e => set("buyerCompanyName", e.target.value)} />
              </Field>
              <Field label="Buyer Phone">
                <Input placeholder="Contact number" value={form.buyerPhone} onChange={e => set("buyerPhone", e.target.value)} />
              </Field>
              <Field label="Buyer GSTIN">
                <Input placeholder="15-digit GSTIN" value={form.buyerGst} onChange={e => set("buyerGst", e.target.value)} />
              </Field>
              <Field label="FSSAI No">
                <Input placeholder="FSSAI License number" value={form.buyerFssaiNumber} onChange={e => set("buyerFssaiNumber", e.target.value)} />
              </Field>
            </div>
          </SectionBlock>

          <SectionBlock num={2} title="Invoice & Document Details" color="emerald">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Invoice / Document No">
                <Input placeholder="Invoice/Doc number" value={form.invoiceDocNumber} onChange={e => set("invoiceDocNumber", e.target.value)} />
              </Field>
              <div>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1">E-Way Bill Applicable?</p>
                <YesNo value={form.ewayBillApplicable} onChange={v => set("ewayBillApplicable", v)} />
              </div>
              {form.ewayBillApplicable === true && (
                <div className="sm:col-span-2 p-2.5 bg-emerald-50/50 border border-emerald-100 rounded-lg">
                  <Field label="E-Way Bill Number">
                    <Input placeholder="E-way bill number" value={form.ewayBillNumber} onChange={e => set("ewayBillNumber", e.target.value)} />
                  </Field>
                </div>
              )}
            </div>
          </SectionBlock>

          <SectionBlock num={3} title="Product Details" color="orange">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Name of Product" required>
                <Input 
                  list="availableProductsList"
                  placeholder="Product name or select from stock" 
                  value={form.productName} 
                  onChange={e => set("productName", e.target.value)} 
                />
                <datalist id="availableProductsList">
                  {availableProductOptions.map(p => (
                    <option key={p.name} value={p.name}>
                      {p.remaining > 0 ? `${p.remaining.toLocaleString()} kg available` : "Out of stock"}
                    </option>
                  ))}
                </datalist>
              </Field>
              <Field label="Lot No / Batch No">
                <Input placeholder="e.g. BATCH-001" value={form.batchNumber} onChange={e => set("batchNumber", e.target.value)} />
              </Field>
              <Field label="Quantity Dispatched" required>
                <div className="flex">
                  <Input
                    type="number" min="0" max={availableQty} step="any" placeholder={`Max: ${availableQty}`}
                    value={form.qtyDispatched}
                    onChange={e => set("qtyDispatched", e.target.value)}
                    style={{ borderRadius: "0.5rem 0 0 0.5rem", borderRight: "none" }}
                  />
                  <span className="flex items-center px-3 bg-gray-100 border border-gray-200 rounded-r-lg text-xs font-bold text-gray-500 flex-shrink-0">
                    kg
                  </span>
                </div>
                {form.productName && (
                  <p className={`text-[10px] mt-1.5 ${qtyDispatched > availableQty ? "text-red-500 font-bold" : "text-emerald-600 font-medium"}`}>
                    Available Stock: {availableQty.toFixed(2)} kg
                  </p>
                )}
              </Field>
              <Field label="Type of Packaging">
                <Input placeholder="e.g. 50kg bags, Box" value={form.packagingType} onChange={e => set("packagingType", e.target.value)} />
              </Field>
              <Field label="Warehouse Location">
                <Input placeholder="e.g. Rack A1, Section C" value={form.warehouseLocation} onChange={e => set("warehouseLocation", e.target.value)} />
              </Field>
              <Field label="Exit Date">
                <Input type="date" value={form.exitDate} onChange={e => set("exitDate", e.target.value)} />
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

          <SectionBlock num={4} title="Transport Mode & Details" color="purple">
            <div className="mb-3">
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-2">Mode of Transport</p>
              <div className="flex gap-2">
                {["buyer self", "transporter"].map(mode => (
                  <button key={mode} type="button" onClick={() => set("transportMode", mode)}
                    className={`flex-1 py-2 text-xs font-semibold rounded-lg border capitalize transition-colors ${
                      form.transportMode === mode ? "bg-purple-600 text-white border-purple-600" : "bg-gray-50 text-gray-600 border-gray-200"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
            
            {form.transportMode === "transporter" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-gray-100">
                <Field label="Transporter Name">
                  <Input placeholder="Transport company / person" value={form.transporterName} onChange={e => set("transporterName", e.target.value)} />
                </Field>
                <Field label="Vehicle Number">
                  <Input placeholder="e.g. DL01AB1234" value={form.vehicleNumber} onChange={e => set("vehicleNumber", e.target.value)} />
                </Field>
                <Field label="Driver Name">
                  <Input placeholder="Driver's name" value={form.driverName} onChange={e => set("driverName", e.target.value)} />
                </Field>
                <Field label="Driver Phone">
                  <Input placeholder="Driver's mobile" value={form.driverPhone} onChange={e => set("driverPhone", e.target.value)} />
                </Field>
                <Field label="Driver ID">
                  <Input placeholder="Driver ID / License number" value={form.driverId} onChange={e => set("driverId", e.target.value)} />
                </Field>
              </div>
            )}
          </SectionBlock>

          {/* Media Evidence */}
          <SectionBlock num={5} title="Media Evidence" color="gray">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {form.transportMode === "transporter" && (
                <MediaUpload label="Photo of Vehicle with Driver" icon={Camera} accept="image/*" value={form.vehiclePhoto} uploading={uploading} onChange={file => handleMediaChange("vehiclePhoto", file)} />
              )}
              <MediaUpload label="Photo of Item" icon={Camera} accept="image/*" value={form.itemPhoto} uploading={uploading} onChange={file => handleMediaChange("itemPhoto", file)} />
              <div className="sm:col-span-2">
                <MediaUpload label="Video of Item" icon={Video} accept="video/*" value={form.itemVideo} uploading={uploading} onChange={file => handleMediaChange("itemVideo", file)} />
              </div>
            </div>
          </SectionBlock>

          <Field label="Remarks">
            <Textarea placeholder="Additional notes..." value={form.remarks} onChange={e => set("remarks", e.target.value)} />
          </Field>

          {error && <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">{error}</div>}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-t border-gray-100 flex-shrink-0">
          <button onClick={onClose} className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors">
            Cancel
          </button>
          <button onClick={handleSubmit} disabled={saving || uploading}
            className="px-5 py-2 bg-orange-600 text-white text-xs font-semibold rounded-lg hover:bg-orange-700 cursor-pointer disabled:opacity-60 transition-colors flex items-center gap-1.5"
          >
            {uploading ? <><Loader2 size={11} className="animate-spin" /> Uploading...</> : saving ? "Saving..." : editEntry ? "Update Stock Exit" : "Save Stock Exit"}
          </button>
        </div>
      </div>
    </div>
  );
}
