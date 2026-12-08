"use client";

import { useState, useRef, useEffect } from "react";
import {
  FileText, ChevronDown, ChevronUp, Printer, Download,
  Edit3, Eye, Plus, X, Check, BookOpen, Layers,
  Award, BadgeCheck, FlaskConical, ClipboardList,
  Anchor, Settings, ChevronRight, Folder, FolderOpen
} from "lucide-react";
import { DOCUMENT_TEMPLATES, getTemplatesByServiceType } from "@/lib/data/documentTemplates";
import { SERVICE_TYPES } from "@/lib/data/projectChecklists";


function fmtDate(iso) {
  if (!iso) return "___________";
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, ".");
}

function hl(value, placeholder = "___________") {
  return value && value.trim() ? value.trim() : placeholder;
}

function IsiMarkingFeeDoc({ fields }) {
  const f = fields;
  return (
    <div className="doc-body font-serif text-[13px] text-gray-900" style={{ lineHeight: "1.7", textAlign: "justify", textJustify: "inter-word" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "26px", letterSpacing: "0.05em", textTransform: "uppercase" }}>
        ACCEPTANCE OF RATE OF MARKING FEE
      </h2>

      <p style={{ marginBottom: "16px", textAlign: "justify", textJustify: "inter-word" }}>
        This is the reference to application <span className="doc-field">{hl(f.applicationRef, "CM/A-________")}</span>
      </p>

      <p style={{ marginBottom: "18px", textAlign: "justify", textJustify: "inter-word" }}>
        We hereby agree to pay marking fee to Bureau of Indian Standards after grant of license to use the Standard Mark on <span className="doc-field">{hl(f.productName, "_______________")}</span> According to <span className="doc-field">{hl(f.isStandard, "____:____")}</span> at the following rates and in the manner stipulated as under :
      </p>

      <div style={{ marginBottom: "18px" }}>
        <p style={{ marginBottom: "8px", fontWeight: "600" }}>i) Rate of Marking Fee:</p>
        <div style={{ marginLeft: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
          <p style={{ margin: 0 }}>
            Unit: <span className="doc-field">{hl(f.unitQuantity, "______ pieces")}</span>
          </p>
          <p style={{ margin: 0 }}>
            Unit Rate: Rs. <span className="doc-field">{hl(f.unitRate, "____.__")}</span> per Unit for all Units
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word", lineHeight: "1.65" }}>
            With a minimum marking fee of Rs. <span className="doc-field">{hl(f.feeLargeScale, "__________")}</span> for Large Scale, Rs. <span className="doc-field">{hl(f.feeMediumScale, "__________")}</span> for Medium Scale, Rs. <span className="doc-field">{hl(f.feeSmallScale, "__________")}</span> for Small Scale and Rs. <span className="doc-field">{hl(f.feeMicroScale, "__________")}</span> for Micro Scale Units.
          </p>
        </div>
      </div>

      <div style={{ marginBottom: "28px" }}>
        <p style={{ marginBottom: "8px", fontWeight: "600" }}>ii) The marking fee is payable as follows:</p>
        <div style={{ marginLeft: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ display: "flex", alignItems: "flex-start" }}>
            <span style={{ minWidth: "24px", flexShrink: 0, fontWeight: "normal" }}>a)</span>
            <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word", flex: 1, lineHeight: "1.65" }}>
              Minimum Marking fee for one operative year payable in advance which will be carried over to next renewal(s).
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start" }}>
            <span style={{ minWidth: "24px", flexShrink: 0, fontWeight: "normal" }}>b)</span>
            <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word", flex: 1, lineHeight: "1.65" }}>
              Actual marking fee for the first nine month of the operative period calculated on the unit rate on the production marked or the minimum fee whichever is higher shall be payable at Delhi/New Delhi at the time of first renewal of license . For subsequent renewals, the actual marking fee for 12 Months period consisting of last operative year or the minimum fee whichever is higher, shall be payable . GST as applicable shall also be paid.
            </p>
          </div>
        </div>
      </div>

      <div style={{ 
        marginTop: "36px", 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "flex-start"
      }}>
        {/* Left Side: Place & Date */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px", width: "45%" }}>
          <p style={{ margin: 0 }}>
            Place: <span className="doc-field">{hl(f.place, "_______________")}</span>
          </p>
          <p style={{ margin: 0 }}>
            Date: <span className="doc-field">{f.date ? fmtDate(f.date) : "__________"}</span>
          </p>
        </div>

        {/* Right Side: Signature, Name, Designation, Seal */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "45%", textAlign: "left" }}>
          <p style={{ margin: 0 }}>
            Signature: <span className="doc-field">{hl(f.signature, "_______________")}</span>
          </p>
          <p style={{ margin: 0 }}>
            Name: <span className="doc-field">{hl(f.signatoryName, "_______________")}</span>
          </p>
          <p style={{ margin: 0 }}>
            Designation: <span className="doc-field">{hl(f.designation, "_______________")}</span>
          </p>
          <p style={{ margin: 0 }}>
            Seal: <span className="doc-field">{hl(f.seal, "_______________")}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function IsiUndertakingDoc({ fields }) {
  const f = fields;
  return (
    <div className="doc-body font-serif text-gray-900" style={{ fontSize: "13px", lineHeight: "1.75" }}>

      {/* ── Centred header ── */}
      <p style={{ textAlign: "center", marginBottom: "6px" }}>Annexure-IV</p>
      <p style={{ textAlign: "center", marginBottom: "24px" }}>Undertaking by applicant applying under option 2</p>

      {/* ── Address block ── */}
      <p style={{ marginBottom: "2px" }}>
        The Head <span className="doc-field">{hl(f.bpbo, "BPBO")}</span>
      </p>
      <p style={{ marginBottom: "20px" }}>Bureau of Indian Standards</p>

      <p style={{ marginBottom: "20px" }}>Dear Madam/ Sir,</p>

      {/* ── Main paragraph – fully justified ── */}
      <p style={{ textAlign: "justify", marginBottom: "16px" }}>
        I{" "}<span className="doc-field">{hl(f.signatoryName, "_______________")}</span>,{" "}
        <span className="doc-field">{hl(f.designation, "___")}</span>{" "}
        have applied for a <u>licence</u> under option-2 on{" "}
        <span className="doc-field">{f.applicationDate ? fmtDate(f.applicationDate) : "__________"}</span>{" "}
        to you for use of BIS standered mark on{" "}
        <span className="doc-field">{hl(f.productName, "_______________")}</span>{" "}
        as per IS{" "}<span className="doc-field">{hl(f.isStandard, "____:____")}</span>{" "}
        being manufactured at our factory at{" "}
        <span className="doc-field">{hl(f.factoryAddress, "_______________")}</span>{" "}
        I clearly understand and agree to the conditions that-
      </p>

      {/* ── Conditions (i)–(v) – tight, justified ── */}
      <div style={{ textAlign: "justify", marginBottom: "32px" }}>
        <p style={{ marginBottom: "3px" }}>
          <u>(i)The <u>Licence</u></u> , if granted against the above application shall be put under suspension by BIS , if the sample drown during the verification visits falls to conform to the relevant Indian Standard,
        </p>
        <p style={{ marginBottom: "3px" }}>
          (ii) <u>in</u> such case of suspension, I shall take necessary corrective actions and inform the same to BIS within one month and offer fresh lot of product manufactured after taking corrective actions, from which sample(s) will be drawn by BIS for third party testing
        </p>
        <p style={{ marginBottom: "3px" }}>
          (iii) <u>the</u> revocation of suspension will be considered only on the basis of complete test report(s) of the fresh sample(s) offered, from third party testing laboratory
        </p>
        <p style={{ marginBottom: "3px" }}>
          (iv) <u>the</u> testing fee for testing of sample drawn for consideration of revocation of suspension shall be borne by me, and
        </p>
        <p style={{ marginBottom: "0" }}>
          (v) in case, the fresh sample drawn by BIS for considering revocation of suspension shows non-conformity, or I fail to inform corrective actions within 30 days from the date of suspension, the <u>licence</u> will be processed for cancellation.
        </p>
      </div>

      {/* ── Footer: Date left, Authorised Signatory right ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", marginTop: "8px" }}>
        <div>
          <p>
            Date:<span className="doc-field">{f.date ? fmtDate(f.date) : "__________"}</span>
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <p style={{ fontWeight: "bold", textDecoration: "underline" }}>Authorised Signatory</p>
        </div>
      </div>
    </div>
  );
}


function IsiBrandNameDeclarationDoc({ fields }) {
  const f = fields;
  return (
    <div className="doc-body font-serif text-[13px] text-gray-900" style={{ lineHeight: "1.4" }}>

      {/* ── Page header: ANNEX G centred, CM/PF307 + Oct.1996 top-right ── */}
      <div style={{ position: "relative", textAlign: "center", marginBottom: "12px" }}>
        <p style={{ fontWeight: "normal", fontSize: "13px" }}>ANNEX G</p>
        <div style={{ position: "absolute", right: 0, top: 0, textAlign: "right", fontSize: "12px" }}>
          <p style={{ textDecoration: "underline" }}>CM/PF307</p>
          <p>Oct. 1996</p>
        </div>
      </div>

      <div style={{ height: "8px" }} />

      {/* ── Bold centred title ── */}
      <p style={{ textAlign: "center", fontWeight: "bold", fontSize: "13px", marginBottom: "2px" }}>
        APPLICANT’S / LICENSEE’S DECLARATION OF BRAND NAME/ TRADEMARK
      </p>
      <p style={{ textAlign: "center", fontWeight: "bold", fontSize: "13px", marginBottom: "16px" }}>
        PROPOSED TO BE COVERED UNDER CERTIFICATION
      </p>

      {/* ── Numbered items 1-4 ── */}
      <p style={{ marginBottom: "8px" }}>
        1. Application No./ Licence No. : <span className="doc-field">{hl(f.applicationNo, "_______________")}</span>
      </p>

      <p style={{ marginBottom: "8px" }}>
        2. Licence Valid upto: <span className="doc-field">{hl(f.licenceValidUpto, "NA")}</span>
      </p>

      <p style={{ marginBottom: "8px" }}>
        3. Name of the Manufacturer and Address: <span className="doc-field">
          {f.companyName ? f.companyName : "_______________"}
          {f.companyName && f.address ? ", Address: " + f.address : ""}
        </span>
      </p>

      <p style={{ marginBottom: "12px" }}>
        4. Brand Names/Trademark(s)being used: <span className="doc-field">{hl(f.brandNameUsed, "_______________")}</span>
      </p>

      {/* ── Point 5 + Table ── */}
      <p style={{ marginBottom: "2px" }}>5.</p>

      <table style={{
        width: "100%",
        borderCollapse: "collapse",
        fontSize: "12px",
        marginBottom: "16px"
      }}>
        <thead>
          <tr>
            <th style={{
              border: "1px solid #333", padding: "6px 8px",
              textAlign: "left", fontWeight: "normal",
              verticalAlign: "top", width: "40%"
            }}>
              Brand Names/Trademark(s) which would be marked on<br/>
              the product bearing the BIS Standard Mark (Give actual<br/>
              design depiction of the Brand<br/>
              Name/Trade Mark(s)
            </th>
            <th style={{
              border: "1px solid #333", padding: "6px 8px",
              textAlign: "left", fontWeight: "normal",
              verticalAlign: "top", width: "15%"
            }}>
              Owned by self<br/>or others
            </th>
            <th style={{
              border: "1px solid #333", padding: "6px 8px",
              textAlign: "left", fontWeight: "normal",
              verticalAlign: "top", width: "15%"
            }}>
              Registered/<br/>Unregistered
            </th>
            <th style={{
              border: "1px solid #333", padding: "6px 8px",
              textAlign: "left", fontWeight: "normal",
              verticalAlign: "top", width: "30%"
            }}>
              Date &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;of<br/>Registration/<br/>Introduction
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ border: "1px solid #333", padding: "8px" }}>
              a) &nbsp;<span className="doc-field">{hl(f.brandNameMarked, "_______________")}</span>
            </td>
            <td style={{ border: "1px solid #333", padding: "8px" }}>
              <span className="doc-field">{hl(f.ownedBy, "Owned")}</span>
            </td>
            <td style={{ border: "1px solid #333", padding: "8px" }}>
              <span className="doc-field">{hl(f.registeredStatus, "Registered")}</span>
            </td>
            <td style={{ border: "1px solid #333", padding: "8px" }}>
              <span className="doc-field">
                {f.dateOfRegistration ? fmtDate(f.dateOfRegistration) : "__________"}
              </span>
            </td>
          </tr>
        </tbody>
      </table>

      {/* ── Static clauses 6-10 ── */}
      <div style={{ fontSize: "12px", lineHeight: "1.4", textAlign: "left" }}>
        <p style={{ marginBottom: "8px" }}>6. Other Brand Names/ Trademark (s) used for the same product marketed without BIS Standard Mark. Give reasons.</p>
        <p style={{ marginBottom: "8px" }}>7. In case Brand Names/Trademark(s) of any other party/manufacturer is being used for purposes of the above, give the<br/>design depiction of the Brand Names/Trademark(s) and copy of the agreement authorizing the use of the same.</p>
        <p style={{ marginBottom: "8px" }}>8. I/We undertake to inform BIS in advance as and when we propose to use any other Brand Names/ Trademark(s) in<br/>conjunction with the operation of the BIS Certification Scheme.</p>
        <p style={{ marginBottom: "8px" }}>9. I/We also undertake that, as far as possible, the entire production which conforms to the specification shall be marked<br/>with the BIS Mark, irrespective of the Brand Names/Trademark(s) used.</p>
        <p style={{ marginBottom: "16px" }}>10. I/We understand that the above has been given only as information to BIS, that BIS has no role in permitting/<br/>approving of any Brand Name or Trade Mark, that this is not in any way be interpreted to mean that BIS has<br/>permitted/approved the use of the Brand Names and Trade Marks listed above, and that the responsibility is entirely<br/>mine/ours.</p>
      </div>

      {/* ── Signature block ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "8px" }}>
        <div style={{ lineHeight: "1.6" }}>
          <p style={{ background: f.place ? "#fef08a" : "transparent", display: "inline-block", paddingRight: "20px", marginBottom: "4px" }}>
            Place: <span className="doc-field">{hl(f.place, "_______________")}</span>
          </p><br/>
          <p style={{ background: f.date ? "#fef08a" : "transparent", display: "inline-block", paddingRight: "20px" }}>
            Dated:<span className="doc-field">{f.date ? fmtDate(f.date) : "__________"}</span>
          </p>
        </div>
        <div style={{ lineHeight: "1.6" }}>
          <p style={{ background: "#fef08a", display: "inline-block", paddingRight: "20px", marginBottom: "8px" }}>Signature:</p><br/>
          <p style={{ background: f.signatoryName ? "#fef08a" : "transparent", display: "inline-block", paddingRight: "20px", marginBottom: "4px" }}>
            Name: <span className="doc-field">{hl(f.signatoryName, "_______________")}</span>
          </p><br/>
          <p style={{ background: f.designation ? "#fef08a" : "transparent", display: "inline-block", paddingRight: "20px", marginBottom: "4px" }}>
            Designation: <span className="doc-field">{hl(f.designation, "_______________")}</span>
          </p><br/>
          <p style={{ background: "#fef08a", display: "inline-block", paddingRight: "20px" }}>Seal:</p>
        </div>
      </div>
    </div>
  );
}

function FmcsApplicationDoc({ fields }) {
  const f = fields;
  return (
    <div className="doc-body font-serif text-[13px] leading-relaxed text-gray-900">
      <h2 className="text-center font-bold underline text-[15px] mb-8 tracking-wide">
        COVER LETTER — FMCS APPLICATION
      </h2>
      <p className="mb-2">To,</p>
      <p className="mb-1">The Director / Head</p>
      <p className="mb-4">
        BIS — <span className="doc-field">{hl(f.bisOffice, "____________ Region")}</span>
      </p>
      <p className="mb-4">
        Subject: Application for Foreign Manufacturer Certification Scheme (FMCS) for{" "}
        <span className="doc-field">{hl(f.productName, "_______________")}</span> — Ref:{" "}
        <span className="doc-field">{hl(f.refNo, "________________")}</span>
      </p>
      <p className="mb-4">
        We, <span className="doc-field">{hl(f.companyName, "M/s _______________")}</span>, hereby
        submit our application for FMCS certification for the above-mentioned product and
        request you to kindly process the same at the earliest.
      </p>
      <p className="mb-4">All required documents are enclosed herewith.</p>
      <div className="mt-10 grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <p>Place: <span className="doc-field">{hl(f.place, "_______________")}</span></p>
          <p>Date: <span className="doc-field">{f.date ? fmtDate(f.date) : "___________"}</span></p>
        </div>
        <div className="space-y-4">
          <p className="font-semibold">Signature: <span className="doc-field ml-4">______________</span></p>
          <p>Name: <span className="doc-field">{hl(f.signatoryName, "_______________")}</span></p>
          <p>Designation: <span className="doc-field">{hl(f.designation, "_______________")}</span></p>
          <p className="mt-2">Seal</p>
        </div>
      </div>
    </div>
  );
}

function BisCrsDeclarationDoc({ fields }) {
  const f = fields;
  return (
    <div className="doc-body font-serif text-[13px] leading-relaxed text-gray-900">
      <h2 className="text-center font-bold underline text-[15px] mb-8 tracking-wide">
        DECLARATION OF CONFORMITY — BIS CRS
      </h2>
      <p className="mb-4">
        We, <span className="doc-field">{hl(f.companyName, "M/s _______________")}</span>, hereby
        declare that the product{" "}
        <span className="doc-field">{hl(f.productName, "_______________")}</span> with Model No.{" "}
        <span className="doc-field">{hl(f.modelNo, "___________")}</span> bearing CRS Registration
        No. <span className="doc-field">{hl(f.crsRegistrationNo, "________________")}</span>{" "}
        conforms to the applicable Indian Standard.
      </p>
      <p className="mb-4">
        The product has been tested vide Test Report No.{" "}
        <span className="doc-field">{hl(f.testReportNo, "____________")}</span> by{" "}
        <span className="doc-field">{hl(f.labName, "________________")}</span>.
      </p>
      <p className="mb-4">
        We take full responsibility for the conformity of the product with all applicable
        essential requirements and standards.
      </p>
      <div className="mt-10 grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <p>Place: <span className="doc-field">{hl(f.place, "_______________")}</span></p>
          <p>Date: <span className="doc-field">{f.date ? fmtDate(f.date) : "___________"}</span></p>
        </div>
        <div className="space-y-4">
          <p className="font-semibold">Signature: <span className="doc-field ml-4">______________</span></p>
          <p>Name: <span className="doc-field">{hl(f.signatoryName, "_______________")}</span></p>
          <p>Designation: <span className="doc-field">{hl(f.designation, "_______________")}</span></p>
          <p className="mt-2">Seal</p>
        </div>
      </div>
    </div>
  );
}

// ── Scope of Licence ──────────────────────────────────────────────────────────
function IsiScopeOfLicenceDoc({ fields }) {
  const f = fields;
  const cellStyle = (w) => ({
    border: "1px solid #333",
    padding: "14px 12px",          // taller cells
    verticalAlign: "top",
    width: w || "auto",
    fontSize: "13px",
  });
  const yellowRow = (children) => (
    <p style={{ marginBottom: "10px" }}>
      <span className="doc-field" style={{ display: "block", padding: "8px 10px", minHeight: "32px" }}>
        <strong>{children}</strong>
      </span>
    </p>
  );
  return (
    <div className="doc-body font-serif text-gray-900" style={{ fontSize: "13px", lineHeight: "1.8" }}>

      {/* Title */}
      <p style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "48px" }}>
        Scope of Licence
      </p>

      {/* Opening paragraph – fully justified */}
      <p style={{ textAlign: "justify", marginBottom: "40px" }}>
        We, at{" "}
        <strong><u><span className="doc-field">{hl(f.companyName, "M/s _______________")}</span></u></strong>,{" "}
        <span className="doc-field">{hl(f.address, "_______________")}</span>{" "}
        declare that we are currently seeking the licence for the following varieties of{" "}
        <span className="doc-field">{hl(f.productName, "_______________")}</span>{" "}
        as per IS{" "}
        <span className="doc-field">{hl(f.isStandard, "____:____")}</span>{" "}
        follows:
      </p>

      {/* Product table */}
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px", marginBottom: "60px" }}>
        <tbody>
          <tr>
            <td style={cellStyle("45%")}>Name of the product</td>
            <td style={cellStyle()}><span className="doc-field">{hl(f.tableProductName, "_______________")}</span></td>
          </tr>
          <tr>
            <td style={cellStyle()}>Model Name</td>
            <td style={cellStyle()}><span className="doc-field">{hl(f.modelName, "_______________")}</span></td>
          </tr>
          <tr>
            <td style={cellStyle()}>Performance Category</td>
            <td style={cellStyle()}><span className="doc-field">{hl(f.performanceCategory, "_______________")}</span></td>
          </tr>
        </tbody>
      </table>

      {/* Signature block – 4-row grid matching original */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 40px", marginTop: "8px" }}>
        {/* Left: full-width yellow rows */}
        <div>
          {yellowRow(<>Place: {hl(f.place, "_______________")}</>)}
          {yellowRow(<>Date: {f.date ? fmtDate(f.date) : "__________"}</>)}
          {yellowRow(<>&nbsp;</>)}
          {yellowRow(<>&nbsp;</>)}
        </div>
        {/* Right: bold label rows */}
        <div style={{ lineHeight: "2.5" }}>
          <p style={{ marginBottom: "10px" }}><strong>Signature:</strong></p>
          <p style={{ marginBottom: "10px" }}><strong>Name: {hl(f.signatoryName, "_______________")}</strong></p>
          <p style={{ marginBottom: "10px" }}><strong>Designation: {hl(f.designation, "_______________")}</strong></p>
          <p style={{ marginBottom: "10px" }}><strong>Seal:</strong></p>
        </div>
      </div>
    </div>
  );
}

// ── Sample Offer Letter ───────────────────────────────────────────────────────
function IsiSampleOfferLetterDoc({ fields }) {
  const f = fields;
  const thStyle = (w, align) => ({
    border: "1px solid #333",
    padding: "6px 8px",
    fontWeight: "600",
    textAlign: align || "center",
    verticalAlign: "middle",
    width: w || "auto",
    background: "#fef08a",         // yellow header cells
  });
  const tdStyle = (align) => ({
    border: "1px solid #333",
    padding: "6px 8px",
    verticalAlign: "top",
    textAlign: align || "left",
  });
  return (
    <div className="doc-body font-serif text-gray-900" style={{ fontSize: "13px", lineHeight: "1.75" }}>

      {/* Title */}
      <p style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "14px", marginBottom: "24px" }}>
        SAMPLE OFFER LETTER
      </p>

      {/* Address block */}
      <p style={{ marginBottom: "4px" }}>To,</p>
      <p style={{ marginBottom: "4px" }}>The Director and Head</p>
      <p style={{ marginBottom: "4px" }}>Branch Office</p>
      <p style={{ marginBottom: "20px" }}>
        BIS,<span className="doc-field">{hl(f.bpbo, "BPBO-_______________")}</span>
      </p>

      {/* Subject */}
      <p style={{ marginBottom: "16px" }}>Sub: To offer Samples for testing from following lots.</p>

      {/* Body */}
      <p style={{ marginBottom: "12px" }}>
        We have manufactured following Lots for BIS Inspection and Testing as per IS{" "}
        <span className="doc-field">{hl(f.isStandard, "____:____")}</span>.
      </p>
      <p style={{ marginBottom: "24px" }}>
        We hereby declare that following Lots were manufactured and tested in our factory and same were
        offer during the BIS inspection visit dated :{" "}
        <span className="doc-field">{f.inspectionDate ? fmtDate(f.inspectionDate) : "__________"}</span>.
      </p>

      {/* Product table */}
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px", marginBottom: "40px" }}>
        <thead>
          <tr>
            <th style={thStyle("6%")}>S.No.</th>
            <th style={thStyle("20%")}>Product Name</th>
            <th style={thStyle("22%")}>Dimension</th>
            <th style={{ ...thStyle("28%"), verticalAlign: "top" }}>Date of Manufacturing ,B. No. / Lot no.</th>
            <th style={thStyle("14%")}>Quantity (Pieces)</th>
          </tr>
        </thead>
        <tbody>
          {/* Row 1 */}
          <tr>
            <td style={tdStyle("center")}>
              <span className="doc-field">1.</span>
            </td>
            <td style={tdStyle()}>
              <span className="doc-field">{hl(f.product1Name, "_______________")}</span>
            </td>
            <td style={tdStyle()}>
              <span className="doc-field">{hl(f.product1Dim, "")}</span>
            </td>
            <td style={{ ...tdStyle(), textAlign: "center" }}>
              <p>B.No- <span className="doc-field">{hl(f.product1BNo, "")}</span></p>
              <p>D.O.M- <span className="doc-field">{hl(f.product1Dom, "")}</span></p>
            </td>
            <td style={tdStyle()}>
              <span className="doc-field">{hl(f.product1Qty, "")}</span>
            </td>
          </tr>
          {/* Row 2 */}
          <tr>
            <td style={tdStyle("center")}>
              <span className="doc-field">2</span>
            </td>
            <td style={tdStyle()}>
              <span className="doc-field">{hl(f.product2Name, "_______________")}</span>
            </td>
            <td style={tdStyle()}>
              <span className="doc-field">{hl(f.product2Dim, "")}</span>
            </td>
            <td style={{ ...tdStyle(), textAlign: "center" }}>
              <p>B.No- <span className="doc-field">{hl(f.product2BNo, "")}</span></p>
              <p>D.O.M- <span className="doc-field">{hl(f.product2Dom, "")}</span></p>
            </td>
            <td style={tdStyle()}>
              <span className="doc-field">{hl(f.product2Qty, "")}</span>
            </td>
          </tr>
        </tbody>
      </table>

      <p style={{ marginTop: "60px" }}>Thanks &amp; Regards</p>
    </div>
  );
}

// ── Acceptance of Scheme of Inspection and Testing ────────────────────────────
function IsiAcceptanceSitDoc({ fields }) {
  const f = fields;
  return (
    <div className="doc-body font-serif text-[13px] leading-relaxed text-gray-900" style={{ lineHeight: "1.7" }}>
      <p style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "14px", marginBottom: "32px", textTransform: "uppercase" }}>
        ACCEPTANCE OF SCHEME OF INSPECTION AND TESTING
      </p>

      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "16px" }}>
        <p style={{ background: f.topDate ? "#fef08a" : "transparent", display: "inline-block", padding: "0 4px" }}>
          Dated: <span className="doc-field">{f.topDate ? fmtDate(f.topDate) : "__________"}</span>
        </p>
      </div>

      <p style={{ textAlign: "justify", marginBottom: "48px" }}>
        We hereby agree that after license is granted to us for <span className="doc-field">{hl(f.productName, "_______________")}</span> as per <span className="doc-field">{hl(f.isStandard, "____:____")}</span>. We<br/>
        shall follow scheme of Inspection and Testing as per <span className="doc-field">{hl(f.schemeReference, "_______________")}</span> strictly and<br/>
        maintain all records.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", marginTop: "16px" }}>
        <div style={{ lineHeight: "2.5" }}>
          <p style={{ background: f.place ? "#fef08a" : "transparent", display: "inline-block", paddingRight: "20px", marginBottom: "8px" }}>
            Place: <span className="doc-field">{hl(f.place, "_______________")}</span>
          </p><br/>
          <p style={{ background: f.date ? "#fef08a" : "transparent", display: "inline-block", paddingRight: "20px" }}>
            Date:<span className="doc-field">{f.date ? fmtDate(f.date) : "__________"}</span>
          </p>
        </div>
        <div style={{ lineHeight: "2.5" }}>
          <p style={{ background: "#fef08a", display: "inline-block", paddingRight: "20px" }}>Signature:</p><br/>
          <p style={{ background: f.signatoryName ? "#fef08a" : "transparent", display: "inline-block", paddingRight: "20px" }}>
            Name: <span className="doc-field">{hl(f.signatoryName, "_______________")}</span>
          </p><br/>
          <p style={{ background: f.designation ? "#fef08a" : "transparent", display: "inline-block", paddingRight: "20px" }}>
            Designation: <span className="doc-field">{hl(f.designation, "_______________")}</span>
          </p><br/>
          <p style={{ background: "#fef08a", display: "inline-block", paddingRight: "20px" }}>Seal:</p>
        </div>
      </div>
    </div>
  );
}

function IsiListofMachineryDoc({ fields }) {
  const f = fields;
  const machines = Array.isArray(f.machines) && f.machines.length > 0 
    ? f.machines 
    : [{}];

  return (
    <div className="doc-body font-serif text-[13px] text-gray-900" style={{ lineHeight: "1.4" }}>
      <p style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "14px", marginBottom: "32px", textTransform: "uppercase" }}>
        LIST OF MACHINERY
      </p>
      
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", marginBottom: "16px" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "8px", textAlign: "left", fontWeight: "bold" }}>Date of Installation</th>
            <th style={{ border: "1px solid #333", padding: "8px", textAlign: "left", fontWeight: "bold" }}>Machinery</th>
            <th style={{ border: "1px solid #333", padding: "8px", textAlign: "left", fontWeight: "bold" }}>Make</th>
            <th style={{ border: "1px solid #333", padding: "8px", textAlign: "left", fontWeight: "bold" }}>Capacity</th>
            <th style={{ border: "1px solid #333", padding: "8px", textAlign: "left", fontWeight: "bold" }}>Number Of Machine</th>
            <th style={{ border: "1px solid #333", padding: "8px", textAlign: "left", fontWeight: "bold" }}>Remarks</th>
          </tr>
        </thead>
        <tbody>
          {machines.map((m, i) => (
            <tr key={i}>
              <td style={{ border: "1px solid #333", padding: "8px" }} className="doc-field">{m.date || ""}</td>
              <td style={{ border: "1px solid #333", padding: "8px" }} className="doc-field">{m.machinery || ""}</td>
              <td style={{ border: "1px solid #333", padding: "8px" }} className="doc-field">{m.make || ""}</td>
              <td style={{ border: "1px solid #333", padding: "8px" }} className="doc-field">{m.capacity || ""}</td>
              <td style={{ border: "1px solid #333", padding: "8px" }} className="doc-field">{m.number || ""}</td>
              <td style={{ border: "1px solid #333", padding: "8px" }} className="doc-field">{m.remarks || ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function IsiFactoryTestReportDoc({ fields }) {
  const f = fields;
  const tests = Array.isArray(f.tests) && f.tests.length > 0 ? f.tests : [{}];

  // Calculate row spans based on presence of S.N
  const rowSpans = [];
  let currentSpanIndex = -1;

  tests.forEach((t, i) => {
    if (t.sn && t.sn.trim() !== "") {
      rowSpans[i] = 1;
      currentSpanIndex = i;
    } else {
      rowSpans[i] = 0;
      if (currentSpanIndex !== -1) {
        rowSpans[currentSpanIndex] += 1;
      } else {
        // Fallback for the first row if S.N is missing
        rowSpans[i] = 1;
        currentSpanIndex = i;
      }
    }
  });

  return (
    <div className="doc-body font-serif text-[13px] text-gray-900" style={{ lineHeight: "1.4" }}>
      <p style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "14px", marginBottom: "24px", textTransform: "uppercase" }}>
        FACTORY TEST REPORT
      </p>

      <div style={{ marginBottom: "24px", lineHeight: "1.8" }}>
        <p><strong>Name of Applicant:</strong> <span className="doc-field">{hl(f.applicantName)}</span></p>
        <p><strong>Address of Applicant:</strong> <span className="doc-field">{hl(f.applicantAddress)}</span></p>
        <p><strong>IS No.:</strong> <span className="doc-field">{hl(f.isNo)}</span></p>
        <p><strong>Product Name:</strong> <span className="doc-field">{hl(f.productName)}</span></p>
        <p><strong>Type:</strong> <span className="doc-field">{hl(f.type)}</span></p>
        <p><strong>Batch no:</strong> <span className="doc-field">{hl(f.batchNo)}</span></p>
        <p><strong>Date of Manufacturing:</strong> <span className="doc-field">{hl(f.dom)}</span></p>
        <p><strong>Date of testing:</strong> <span className="doc-field">{hl(f.dot)}</span></p>
        <p><strong>Declared value:</strong> <span className="doc-field">{hl(f.declaredValue)}</span></p>
      </div>
      
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", marginBottom: "32px" }}>
        <thead>
          <tr>
            <th rowSpan="2" style={{ border: "1px solid #333", padding: "6px", textAlign: "center", fontWeight: "bold", width: "5%" }}>S.N</th>
            <th rowSpan="2" style={{ border: "1px solid #333", padding: "6px", textAlign: "center", fontWeight: "bold", width: "20%" }}>Requirements</th>
            <th colSpan="3" style={{ border: "1px solid #333", padding: "6px", textAlign: "center", fontWeight: "bold" }}>Test Method</th>
            <th rowSpan="2" style={{ border: "1px solid #333", padding: "6px", textAlign: "center", fontWeight: "bold", width: "15%" }}>Results</th>
          </tr>
          <tr>
            <th style={{ border: "1px solid #333", padding: "6px", textAlign: "center", fontWeight: "bold", width: "10%" }}>IS code Ref</th>
            <th style={{ border: "1px solid #333", padding: "6px", textAlign: "center", fontWeight: "bold", width: "10%" }}>Clause</th>
            <th style={{ border: "1px solid #333", padding: "6px", textAlign: "center", fontWeight: "bold", width: "40%" }}>Value as per specification</th>
          </tr>
        </thead>
        <tbody>
          {tests.map((t, i) => {
            const span = rowSpans[i];
            return (
              <tr key={i}>
                {span > 0 && (
                  <td rowSpan={span} style={{ border: "1px solid #333", padding: "6px", textAlign: "center", verticalAlign: "top" }} className="doc-field">{t.sn || ""}</td>
                )}
                {span > 0 && (
                  <td rowSpan={span} style={{ border: "1px solid #333", padding: "6px", verticalAlign: "top" }} className="doc-field">{t.requirements || ""}</td>
                )}
                {span > 0 && (
                  <td rowSpan={span} style={{ border: "1px solid #333", padding: "6px", textAlign: "center", verticalAlign: "top" }} className="doc-field">{t.isCodeRef || ""}</td>
                )}
                <td style={{ border: "1px solid #333", padding: "6px", textAlign: "center", verticalAlign: "top" }} className="doc-field">{t.clause || ""}</td>
                <td style={{ border: "1px solid #333", padding: "6px", verticalAlign: "top" }} className="doc-field">{t.value || ""}</td>
                <td style={{ border: "1px solid #333", padding: "6px", verticalAlign: "top" }} className="doc-field">{t.results || ""}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "40px", fontWeight: "bold" }}>
        <p style={{ textDecoration: "underline" }}>Firm's representative</p>
        <p>QCI</p>
      </div>
    </div>
  );
}

function HallmarkingBreakdownMaintenanceDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 20;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-serif text-[12px] text-gray-900" style={{ lineHeight: "1.35" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "14px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        BREAKDOWN MAINTENANCE
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11.5px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "6px 7px", textAlign: "left", verticalAlign: "top", fontWeight: "600", width: "18%" }}>
              Name of Machine
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 7px", textAlign: "left", verticalAlign: "top", fontWeight: "600", width: "16%" }}>
              Date &amp; Time<br />of Call
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 7px", textAlign: "left", verticalAlign: "top", fontWeight: "600", width: "16%" }}>
              Time at which<br />Attended
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 7px", textAlign: "left", verticalAlign: "top", fontWeight: "600", width: "35%" }}>
              Details of maintenance carried out<br />cause of breakdown &amp; action taken
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 7px", textAlign: "left", verticalAlign: "top", fontWeight: "600", width: "15%" }}>
              Remarks
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, i) => (
            <tr key={i} style={{ height: "30px" }}>
              <td style={{ border: "1px solid #333", padding: "5px 7px" }} />
              <td style={{ border: "1px solid #333", padding: "5px 7px" }} />
              <td style={{ border: "1px solid #333", padding: "5px 7px" }} />
              <td style={{ border: "1px solid #333", padding: "5px 7px" }} />
              <td style={{ border: "1px solid #333", padding: "5px 7px" }} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingCalibrationScheduleDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 20;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-serif text-[12px] text-gray-900" style={{ lineHeight: "1.35" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "14px", marginBottom: "14px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
        CALIBRATION SCHEDULE OF TESTING &amp; INSPECTION EQUIPMENTS
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "6px 5px", textAlign: "center", verticalAlign: "top", fontWeight: "600", width: "8%" }}>
              S.NO.
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "center", verticalAlign: "top", fontWeight: "600", width: "24%" }}>
              NAME OF THE<br />INSTRUMENT
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 5px", textAlign: "center", verticalAlign: "top", fontWeight: "600", width: "15%" }}>
              CALIBRATED<br />ON
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 5px", textAlign: "center", verticalAlign: "top", fontWeight: "600", width: "16%" }}>
              CALIBRATION<br />DUE ON
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 5px", textAlign: "center", verticalAlign: "top", fontWeight: "600", width: "17%" }}>
              FREQUENCY OF<br />CALIBRATION
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "center", verticalAlign: "top", fontWeight: "600", width: "20%" }}>
              CALIBRATED BY
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, i) => (
            <tr key={i} style={{ height: "30px" }}>
              <td style={{ border: "1px solid #333", padding: "5px 6px" }} />
              <td style={{ border: "1px solid #333", padding: "5px 6px" }} />
              <td style={{ border: "1px solid #333", padding: "5px 6px" }} />
              <td style={{ border: "1px solid #333", padding: "5px 6px" }} />
              <td style={{ border: "1px solid #333", padding: "5px 6px" }} />
              <td style={{ border: "1px solid #333", padding: "5px 6px" }} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const DEFAULT_COMPETENCE_CRITERIA_ROWS = [
  {
    sn: "1.",
    designation: "Quality Manager",
    qualification: "Graduate / Post Graduate in any subject",
    experience: "General Mgmt. with awareness of IS 15820 & ISO 17025",
    remarks: "",
  },
  {
    sn: "2.",
    designation: "Assay Master",
    qualification: "Post Graduate / Graduate in Science",
    experience: "Experience in testing and awareness about IS 15820",
    remarks: "",
  },
  {
    sn: "3.",
    designation: "Assay Master",
    qualification: "Post Graduate / Graduate in Science",
    experience: "Experience in analytical testing / Gold Testing",
    remarks: "",
  },
];

function HallmarkingCompetenceCriteriaDoc({ fields }) {
  const f = fields;
  const hasCustom = Array.isArray(f.criteria) && f.criteria.length > 0;
  const rows = hasCustom ? f.criteria : DEFAULT_COMPETENCE_CRITERIA_ROWS;

  return (
    <div className="doc-body font-serif text-[13px] text-gray-900" style={{ lineHeight: "1.5" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "24px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        COMPETENCE CRITERIA
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "8px 6px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "9%" }}>
              S. No.
            </th>
            <th style={{ border: "1px solid #333", padding: "8px 8px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "19%" }}>
              Designation
            </th>
            <th style={{ border: "1px solid #333", padding: "8px 8px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "25%" }}>
              Minimum Academic &amp; Professional Qualification Required
            </th>
            <th style={{ border: "1px solid #333", padding: "8px 8px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "30%" }}>
              Minimum Experience / Competence Required
            </th>
            <th style={{ border: "1px solid #333", padding: "8px 8px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "17%" }}>
              Remarks
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={{ height: "72px" }}>
              <td style={{ border: "1px solid #333", padding: "10px 6px", verticalAlign: "top" }}>
                {hasCustom && row.sn ? <span className="doc-field">{row.sn}</span> : (row.sn || "")}
              </td>
              <td style={{ border: "1px solid #333", padding: "10px 8px", verticalAlign: "top" }}>
                {hasCustom && row.designation ? <span className="doc-field">{row.designation}</span> : (row.designation || "")}
              </td>
              <td style={{ border: "1px solid #333", padding: "10px 8px", verticalAlign: "top" }}>
                {hasCustom && row.qualification ? <span className="doc-field">{row.qualification}</span> : (row.qualification || "")}
              </td>
              <td style={{ border: "1px solid #333", padding: "10px 8px", verticalAlign: "top" }}>
                {hasCustom && row.experience ? <span className="doc-field">{row.experience}</span> : (row.experience || "")}
              </td>
              <td style={{ border: "1px solid #333", padding: "10px 8px", verticalAlign: "top" }}>
                {hasCustom && row.remarks ? <span className="doc-field">{row.remarks}</span> : (row.remarks || "")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingCustomerComplaintsDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 20;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-serif text-[12px] text-gray-900" style={{ lineHeight: "1.35" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "14px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        RECORD OF CUSTOMER COMPLAINTS
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "6px 5px", textAlign: "center", verticalAlign: "top", fontWeight: "600", width: "9%" }}>
              Date
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 5px", textAlign: "center", verticalAlign: "top", fontWeight: "600", width: "20%" }}>
              Name &amp; Address of Customer
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 5px", textAlign: "center", verticalAlign: "top", fontWeight: "600", width: "13%" }}>
              Details of<br />Service
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 5px", textAlign: "center", verticalAlign: "top", fontWeight: "600", width: "16%" }}>
              Details of<br />complaints
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 5px", textAlign: "center", verticalAlign: "top", fontWeight: "600", width: "16%" }}>
              Investigation<br />Carried out
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 5px", textAlign: "center", verticalAlign: "top", fontWeight: "600", width: "14%" }}>
              Complaints<br />closed/resolved
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 5px", textAlign: "center", verticalAlign: "top", fontWeight: "600", width: "12%" }}>
              Remarks
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, i) => (
            <tr key={i} style={{ height: "30px" }}>
              <td style={{ border: "1px solid #333", padding: "5px 5px" }} />
              <td style={{ border: "1px solid #333", padding: "5px 5px" }} />
              <td style={{ border: "1px solid #333", padding: "5px 5px" }} />
              <td style={{ border: "1px solid #333", padding: "5px 5px" }} />
              <td style={{ border: "1px solid #333", padding: "5px 5px" }} />
              <td style={{ border: "1px solid #333", padding: "5px 5px" }} />
              <td style={{ border: "1px solid #333", padding: "5px 5px" }} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingCustomerFeedbackDoc({ fields }) {
  const f = fields;
  const parameters = [
    "Service Quality",
    "Delivery Performance :\nMeeting delivery commitments",
    "After service :\nResponse to Customer Complaints",
    "Corrective actions :\nCounter measures taken by company in response to customer complaints to prevent recurrence of problems",
    "Packaging",
  ];

  return (
    <div className="doc-body font-serif text-[12px] text-gray-900" style={{ lineHeight: "1.35" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "14px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        CUSTOMER FEEDBACK
      </h2>

      {/* Customer's Name & Address */}
      <div style={{ border: "1px solid #333", padding: "6px 8px", minHeight: "54px", marginBottom: "6px" }}>
        <div>Customer&apos;s Name &amp; Address :</div>
        {f.customerNameAddress && (
          <div style={{ marginTop: "4px" }}>
            <span className="doc-field">{f.customerNameAddress}</span>
          </div>
        )}
      </div>

      <p style={{ margin: "6px 0 8px 0" }}>
        Please rate us on quality parameters listed below :
      </p>

      {/* Quality Parameters Table */}
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11.5px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th rowSpan={2} style={{ border: "1px solid #333", padding: "6px 8px", textAlign: "left", verticalAlign: "top", fontWeight: "600", width: "38%" }}>
              Quality Parameters
            </th>
            <th colSpan={3} style={{ border: "1px solid #333", padding: "4px 6px", textAlign: "center", fontWeight: "600", width: "27%" }}>
              Ratings
            </th>
            <th rowSpan={2} style={{ border: "1px solid #333", padding: "6px 8px", textAlign: "center", verticalAlign: "top", fontWeight: "600", width: "35%" }}>
              Remarks
            </th>
          </tr>
          <tr>
            <th style={{ border: "1px solid #333", padding: "3px 6px", textAlign: "center", fontWeight: "600", width: "9%" }}>1</th>
            <th style={{ border: "1px solid #333", padding: "3px 6px", textAlign: "center", fontWeight: "600", width: "9%" }}>2</th>
            <th style={{ border: "1px solid #333", padding: "3px 6px", textAlign: "center", fontWeight: "600", width: "9%" }}>3</th>
          </tr>
        </thead>
        <tbody>
          {parameters.map((param, i) => (
            <tr key={i}>
              <td style={{ border: "1px solid #333", padding: "8px 8px", verticalAlign: "middle", whiteSpace: "pre-line" }}>
                {param}
              </td>
              <td style={{ border: "1px solid #333", padding: "8px 6px" }} />
              <td style={{ border: "1px solid #333", padding: "8px 6px" }} />
              <td style={{ border: "1px solid #333", padding: "8px 6px" }} />
              <td style={{ border: "1px solid #333", padding: "8px 8px" }} />
            </tr>
          ))}
        </tbody>
      </table>

      {/* Legend */}
      <div style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", borderBottom: "1px solid #333", padding: "10px 8px" }}>
        <span>Legend :</span>
        <span style={{ marginLeft: "18px" }}>1 : Good</span>
        <span style={{ marginLeft: "28px" }}>2 : V.Good</span>
        <span style={{ marginLeft: "28px" }}>3 : Excellent</span>
      </div>

      {/* Suggestions for improvement */}
      <div style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", borderBottom: "1px solid #333", padding: "6px 8px", minHeight: "95px" }}>
        Suggestions for improvement :
      </div>

      {/* Name, Designation & Signature */}
      <div style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", borderBottom: "1px solid #333", padding: "6px 8px", minHeight: "95px" }}>
        Name , Designation &amp; Signature of person filling the feedback form :
      </div>

      {/* For Official use only */}
      <div style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", borderBottom: "1px solid #333", padding: "6px 8px", minHeight: "110px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <div>For Official use only :</div>
          <div>Action taken to improve customer satisfaction</div>
        </div>
        <div style={{ textAlign: "right", paddingRight: "40px", paddingBottom: "4px" }}>
          (Management Representative)
        </div>
      </div>
    </div>
  );
}

function HallmarkingEquipmentHistoryDoc({ fields }) {
  const f = fields;
  return (
    <div className="doc-body font-serif text-[12px] text-gray-900" style={{ lineHeight: "1.5" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "18px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        EQUIPMENT HISTORY
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: "10px 24px", marginBottom: "18px", fontWeight: "bold", fontSize: "12px" }}>
        <div>
          Name Of Equipment{" "}
          {f.equipmentName ? <span className="doc-field">{f.equipmentName}</span> : "_________________________"}
        </div>
        <div>
          Make{" "}
          {f.make ? <span className="doc-field">{f.make}</span> : "____________________"}
        </div>
        <div>
          Date of Purchase{" "}
          {f.dateOfPurchase ? <span className="doc-field">{f.dateOfPurchase}</span> : "_________________________"}
        </div>
        <div />
        <div>
          S.No. / Model / Type{" "}
          {f.serialModelType ? <span className="doc-field">{f.serialModelType}</span> : "_______________________"}
        </div>
        <div>
          Range &amp; Accuracy{" "}
          {f.rangeAccuracy ? <span className="doc-field">{f.rangeAccuracy}</span> : "_______________"}
        </div>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11.5px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "center", verticalAlign: "middle", fontWeight: "bold", width: "13%" }}>
              Date of<br />service/ Repair
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "center", verticalAlign: "middle", fontWeight: "bold", width: "40%" }}>
              Detail of Service/Repair
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "center", verticalAlign: "middle", fontWeight: "bold", width: "14%" }}>
              Carried out By
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "center", verticalAlign: "middle", fontWeight: "bold", width: "16%" }}>
              Remarks
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "center", verticalAlign: "middle", fontWeight: "bold", width: "17%" }}>
              Signature
            </th>
          </tr>
        </thead>
        <tbody>
          <tr style={{ height: "440px" }}>
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingEquipmentLogDoc({ fields }) {
  const f = fields;
  return (
    <div className="doc-body font-serif text-[12px] text-gray-900" style={{ lineHeight: "1.5" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "22px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        EQUIPMENT LOG
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: "16px 24px", marginBottom: "22px", fontWeight: "bold", fontSize: "12px" }}>
        <div>
          Name Of Equipment{" "}
          {f.equipmentName ? <span className="doc-field">{f.equipmentName}</span> : "_________________________"}
        </div>
        <div>
          Make{" "}
          {f.make ? <span className="doc-field">{f.make}</span> : "____________________"}
        </div>
        <div>
          S.No. / Model / Type{" "}
          {f.serialModelType ? <span className="doc-field">{f.serialModelType}</span> : "_______________________"}
        </div>
        <div>
          Range{" "}
          {f.range ? <span className="doc-field">{f.range}</span> : "____________________"}
        </div>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "8%" }}>
              S.No.
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "12%" }}>
              Date
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "17%" }}>
              Time Of<br />Starting Of<br />Eqpt.
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "17%" }}>
              Time Of<br />Closure Of<br />Eqpt.
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "14%" }}>
              No. Of<br />Sample<br />Tested
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "15%" }}>
              Operated<br />By
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "17%" }}>
              Remarks
            </th>
          </tr>
        </thead>
        <tbody>
          <tr style={{ height: "500px" }}>
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingFinenessesDoc() {
  const grades = [
    "958 = 23K",
    "916 = 22K",
    "833 = 20K",
    "750 = 18K",
    "585 = 14 K",
    "375 = 9K",
  ];

  return (
    <div className="doc-body font-serif text-gray-900" style={{ paddingTop: "36px", textAlign: "center" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "16px", marginBottom: "42px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
        HALLMARKING SHALL BE DONE FOR FOLLOWING FINENESSES
      </h2>

      <p style={{ fontWeight: "bold", textDecoration: "underline", fontSize: "17px", marginBottom: "28px" }}>
        GOLD
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px", fontWeight: "bold", fontSize: "16px" }}>
        {grades.map((g) => (
          <p key={g} style={{ margin: 0 }}>{g}</p>
        ))}
      </div>
    </div>
  );
}

function HallmarkingFireAssaySheetDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 20;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-serif text-[10px] text-gray-900" style={{ lineHeight: "1.25" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "none", fontSize: "14px", marginBottom: "12px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        FIRE ASSAY SHEET
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "9.5px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "6%" }}>Date</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "5%" }}>S.NO.</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "8%" }}>Job Card<br />No</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "7%" }}>Code No</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "10%" }}>Initial Wt. of the sample m1 in mg</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "8%" }}>Wt. Ag Added in mg</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "8%" }}>Wt. Cu Added in mg</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "11%" }}>Wt of the gold cornet after assaying m2 in mg</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "6%" }}>&Delta;<br />in mg</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "8%" }}>&Delta; Average<br />in mg</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "8%" }}>Fineness<br />in ppt</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "8%" }}>Mean Fineness in ppt</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "7%" }}>Remarks (pass/ fail/ repeat)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, i) => (
            <tr key={i} style={{ height: "28px" }}>
              <td style={{ border: "1px solid #333", padding: "3px" }} />
              <td style={{ border: "1px solid #333", padding: "3px" }} />
              <td style={{ border: "1px solid #333", padding: "3px" }} />
              <td style={{ border: "1px solid #333", padding: "3px" }} />
              <td style={{ border: "1px solid #333", padding: "3px" }} />
              <td style={{ border: "1px solid #333", padding: "3px" }} />
              <td style={{ border: "1px solid #333", padding: "3px" }} />
              <td style={{ border: "1px solid #333", padding: "3px" }} />
              <td style={{ border: "1px solid #333", padding: "3px" }} />
              <td style={{ border: "1px solid #333", padding: "3px" }} />
              <td style={{ border: "1px solid #333", padding: "3px" }} />
              <td style={{ border: "1px solid #333", padding: "3px" }} />
              <td style={{ border: "1px solid #333", padding: "3px" }} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Map template id → renderer component
const RENDERERS = {
  isi_marking_fee_acceptance:        IsiMarkingFeeDoc,
  isi_undertaking_letter:            IsiUndertakingDoc,
  isi_brand_name_declaration:        IsiBrandNameDeclarationDoc,
  isi_scope_of_licence:              IsiScopeOfLicenceDoc,
  isi_sample_offer_letter:           IsiSampleOfferLetterDoc,
  isi_acceptance_sit:                IsiAcceptanceSitDoc,
  fmcs_application_letter:           FmcsApplicationDoc,
  hallmarking_breakdown_maintenance: HallmarkingBreakdownMaintenanceDoc,
  hallmarking_calibration_schedule:  HallmarkingCalibrationScheduleDoc,
  hallmarking_competence_criteria:   HallmarkingCompetenceCriteriaDoc,
  hallmarking_customer_complaints:   HallmarkingCustomerComplaintsDoc,
  hallmarking_customer_feedback:     HallmarkingCustomerFeedbackDoc,
  hallmarking_equipment_history:     HallmarkingEquipmentHistoryDoc,
  hallmarking_equipment_log:         HallmarkingEquipmentLogDoc,
  hallmarking_finenesses:            HallmarkingFinenessesDoc,
  hallmarking_fire_assay_sheet:      HallmarkingFireAssaySheetDoc,
  bis_crs_declaration:               BisCrsDeclarationDoc,
  isi_list_of_machinery:             IsiListofMachineryDoc,
  isi_factory_test_report:           IsiFactoryTestReportDoc,
};

// ─── SERVICE TYPE CONFIG ───────────────────────────────────────────────────────
const SERVICE_CONFIG = {
  isi:         { label: "ISI",         color: "bg-blue-100 text-blue-700 border-blue-200",     accent: "blue",     icon: BadgeCheck },
  fmcs:        { label: "FMCS",        color: "bg-purple-100 text-purple-700 border-purple-200", accent: "purple",  icon: FlaskConical },
  hallmarking: { label: "Hallmarking", color: "bg-amber-100 text-amber-700 border-amber-200",  accent: "amber",    icon: Award },
  bis_crs:     { label: "BIS CRS",     color: "bg-emerald-100 text-emerald-700 border-emerald-200", accent: "emerald", icon: ClipboardList },
};

// ─── Field Input ───────────────────────────────────────────────────────────────
function TableFieldInput({ field, value, onChange }) {
  const rows = Array.isArray(value) ? value : [];
  
  const addRow = () => {
    const newRow = {};
    field.columns.forEach(c => newRow[c.key] = "");
    onChange([...rows, newRow]);
  };
  
  const updateRow = (index, key, val) => {
    const newRows = [...rows];
    newRows[index] = { ...newRows[index], [key]: val };
    onChange(newRows);
  };
  
  const removeRow = (index) => {
    const newRows = rows.filter((_, i) => i !== index);
    onChange(newRows);
  };

  return (
    <div className="space-y-3 mt-1.5">
      {rows.map((row, i) => (
        <div key={i} className="flex gap-2 items-start bg-white p-3 rounded-xl border border-gray-200/90 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 flex-1">
             {field.columns.map(col => (
               <div key={col.key}>
                 <span className="block text-[11px] font-bold text-gray-700 mb-1">{col.label}</span>
                 <input 
                   type={col.type || "text"}
                   value={row[col.key] || ""}
                   onChange={e => updateRow(i, col.key, e.target.value)}
                   placeholder={col.placeholder}
                   className="w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs font-medium text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 bg-white transition"
                 />
               </div>
             ))}
          </div>
          <button type="button" onClick={() => removeRow(i)} className="text-gray-400 hover:text-red-600 p-1.5 hover:bg-red-50 rounded-lg transition self-start mt-1 sm:mt-5 cursor-pointer" title="Remove row">
             <X size={14} />
          </button>
        </div>
      ))}
      <button type="button" onClick={addRow} className="flex items-center justify-center gap-1.5 w-full py-2 border border-dashed border-indigo-300 bg-indigo-50/60 text-indigo-700 hover:bg-indigo-100/70 rounded-xl text-xs font-bold transition cursor-pointer">
        <Plus size={14} /> Add Row
      </button>
    </div>
  );
}

function FieldInput({ field, value, onChange }) {
  const inputCls = "w-full px-3 py-2 border border-gray-200 rounded-xl text-xs font-medium text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 bg-white transition";

  return (
    <div>
      <label className="flex items-center gap-1.5 text-[11px] font-bold text-gray-800 mb-1">
        <span>{field.label}</span>
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" title="Dynamic field" />
      </label>
      {field.type === "blank_rows" ? (
        <div className="space-y-2.5 mt-1.5">
          <div className="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-gray-200">
            <span className="text-xs font-bold text-gray-800">Current Rows</span>
            <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/70 px-2.5 py-0.5 rounded-full">
              {typeof value === "number" ? value : (field.defaultRows || 20)} rows
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChange((typeof value === "number" ? value : (field.defaultRows || 20)) + 1)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 border border-dashed border-indigo-300 bg-indigo-50/60 text-indigo-700 hover:bg-indigo-100/70 rounded-xl text-xs font-bold transition cursor-pointer"
            >
              <Plus size={14} /> Add Row
            </button>
            <button
              type="button"
              disabled={(typeof value === "number" ? value : (field.defaultRows || 20)) <= 1}
              onClick={() => onChange(Math.max(1, (typeof value === "number" ? value : (field.defaultRows || 20)) - 1))}
              className="px-3 py-2 border border-gray-200 bg-white text-gray-800 hover:bg-red-50 hover:text-red-600 hover:border-red-200 rounded-xl text-xs font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Remove Row
            </button>
          </div>
        </div>
      ) : field.type === "table" ? (
        <TableFieldInput field={field} value={value} onChange={onChange} />
      ) : field.type === "date" ? (
        <input
          type="date"
          value={value || ""}
          onChange={e => onChange(e.target.value)}
          className={inputCls}
        />
      ) : field.type === "number" ? (
        <input
          type="number"
          value={value || ""}
          onChange={e => onChange(e.target.value)}
          placeholder={field.placeholder}
          className={inputCls}
        />
      ) : (
        <input
          type="text"
          value={value || ""}
          onChange={e => onChange(e.target.value)}
          placeholder={field.placeholder}
          className={inputCls}
        />
      )}
    </div>
  );
}

function LetterheadSettings({ config, setConfig }) {
  const [isOpen, setIsOpen] = useState(false);
  const [savedProfiles, setSavedProfiles] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem("crm_letterheads");
    if (saved) {
      try { setSavedProfiles(JSON.parse(saved)); } catch (e) {}
    }
  }, []);

  const handleSave = (e) => {
    e.stopPropagation();
    if (!config.companyName.trim()) {
      alert("Please enter a Company Name first to save this letterhead profile.");
      return;
    }
    const updated = { ...savedProfiles, [config.companyName]: config };
    setSavedProfiles(updated);
    localStorage.setItem("crm_letterheads", JSON.stringify(updated));
    alert("Letterhead saved for company: " + config.companyName);
  };

  const handleLoad = (e) => {
    const profile = savedProfiles[e.target.value];
    if (profile) {
      setConfig({
        includeText: true,
        companyName: "",
        addressLabel: "Office",
        address: "",
        gstLabel: "GST No",
        gstNo: "",
        landlineLabel: "Landline",
        landline: "",
        contactLabel: "Contact no",
        contactNo: "",
        emailLabel: "Email",
        email: "",
        websiteLabel: "Website",
        website: "",
        extraLines: [],
        ...profile,
      });
    }
  };

  const handleChange = (field, value) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  const addExtraLine = () => {
    setConfig(prev => ({
      ...prev,
      extraLines: [...(prev.extraLines || []), { label: "Corporate Office", value: "" }],
    }));
  };

  const updateExtraLine = (idx, key, val) => {
    setConfig(prev => {
      const next = [...(prev.extraLines || [])];
      next[idx] = { ...next[idx], [key]: val };
      return { ...prev, extraLines: next };
    });
  };

  const removeExtraLine = (idx) => {
    setConfig(prev => ({
      ...prev,
      extraLines: (prev.extraLines || []).filter((_, i) => i !== idx),
    }));
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
      <div
        className="px-4 py-3 border-b border-gray-100 flex items-center justify-between cursor-pointer hover:bg-gray-50/70 transition"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gray-100 text-gray-700 flex items-center justify-center">
            <Settings size={13} />
          </div>
          <p className="text-xs font-bold text-gray-900">Letterhead &amp; Footer</p>
        </div>
        <div className="flex items-center gap-3">
          <label
            className="flex items-center gap-1.5 text-[11px] cursor-pointer select-none bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-200/80 hover:bg-gray-100/70 transition"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              type="checkbox"
              checked={config.includeText}
              onChange={(e) => handleChange('includeText', e.target.checked)}
              className="rounded text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
            />
            <span className="font-semibold text-gray-800">Show on Print</span>
          </label>
          {isOpen ? <ChevronDown size={15} className="text-gray-500" /> : <ChevronRight size={15} className="text-gray-500" />}
        </div>
      </div>

      {isOpen && (
        <div className="p-4 space-y-3 max-h-[58vh] overflow-y-auto bg-gray-50/40">
          {/* Saved Companies */}
          <div className="flex items-center gap-2 bg-white p-2 rounded-xl border border-gray-200/80">
            <select
              className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-900 bg-gray-50/80 border border-gray-200/80 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              onChange={handleLoad}
              value=""
            >
              <option value="" disabled>Load saved company...</option>
              {Object.keys(savedProfiles).map(name => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleSave}
              className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-semibold rounded-lg hover:bg-indigo-700 transition whitespace-nowrap cursor-pointer"
            >
              Save Profile
            </button>
          </div>

          {/* Company Name */}
          <div>
            <label className="block text-[11px] font-bold text-gray-700 mb-1">Company Name</label>
            <input
              type="text"
              value={config.companyName}
              onChange={e => handleChange('companyName', e.target.value)}
              placeholder="e.g. ABC Manufacturing Pvt. Ltd."
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 bg-white transition"
            />
          </div>

          {/* Unified Split Label + Value Fields */}
          <div className="space-y-2.5">
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">Address <span className="font-medium text-gray-500">(editable label)</span></label>
              <div className="flex rounded-xl border border-gray-200 overflow-hidden bg-white focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-400 transition">
                <input
                  type="text"
                  value={config.addressLabel ?? "Office"}
                  onChange={e => handleChange('addressLabel', e.target.value)}
                  placeholder="Label"
                  className="w-28 flex-shrink-0 px-2.5 py-2 bg-gray-50 border-r border-gray-200 text-xs font-bold text-gray-800 focus:outline-none"
                />
                <input
                  type="text"
                  value={config.address}
                  onChange={e => handleChange('address', e.target.value)}
                  placeholder="Address, City, State - PIN"
                  className="flex-1 min-w-0 px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">Tax / Reg. No.</label>
              <div className="flex rounded-xl border border-gray-200 overflow-hidden bg-white focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-400 transition">
                <input
                  type="text"
                  value={config.gstLabel ?? "GST No"}
                  onChange={e => handleChange('gstLabel', e.target.value)}
                  placeholder="Label"
                  className="w-28 flex-shrink-0 px-2.5 py-2 bg-gray-50 border-r border-gray-200 text-xs font-bold text-gray-800 focus:outline-none"
                />
                <input
                  type="text"
                  value={config.gstNo}
                  onChange={e => handleChange('gstNo', e.target.value)}
                  placeholder="e.g. 07AAAAA0000A1Z5"
                  className="flex-1 min-w-0 px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">Landline / Phone</label>
              <div className="flex rounded-xl border border-gray-200 overflow-hidden bg-white focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-400 transition">
                <input
                  type="text"
                  value={config.landlineLabel ?? "Landline"}
                  onChange={e => handleChange('landlineLabel', e.target.value)}
                  placeholder="Label"
                  className="w-28 flex-shrink-0 px-2.5 py-2 bg-gray-50 border-r border-gray-200 text-xs font-bold text-gray-800 focus:outline-none"
                />
                <input
                  type="text"
                  value={config.landline}
                  onChange={e => handleChange('landline', e.target.value)}
                  placeholder="e.g. 011-XXXXXXXX"
                  className="flex-1 min-w-0 px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">Contact / Mobile</label>
              <div className="flex rounded-xl border border-gray-200 overflow-hidden bg-white focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-400 transition">
                <input
                  type="text"
                  value={config.contactLabel ?? "Contact no"}
                  onChange={e => handleChange('contactLabel', e.target.value)}
                  placeholder="Label"
                  className="w-28 flex-shrink-0 px-2.5 py-2 bg-gray-50 border-r border-gray-200 text-xs font-bold text-gray-800 focus:outline-none"
                />
                <input
                  type="text"
                  value={config.contactNo}
                  onChange={e => handleChange('contactNo', e.target.value)}
                  placeholder="e.g. +91 9876543210"
                  className="flex-1 min-w-0 px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Extra Custom Header Lines */}
          <div className="pt-1 space-y-2 border-t border-gray-200/70">
            <div className="flex items-center justify-between pt-1">
              <label className="text-[11px] font-bold text-gray-700">Additional Lines <span className="font-medium text-gray-500">(Corporate Office / Warehouse)</span></label>
              <button
                type="button"
                onClick={addExtraLine}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-[11px] font-bold transition cursor-pointer"
              >
                <Plus size={12} /> Add Line
              </button>
            </div>
            {(config.extraLines || []).map((line, idx) => (
              <div key={idx} className="flex gap-1.5 items-center">
                <div className="flex-1 flex rounded-xl border border-gray-200 overflow-hidden bg-white focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-400 transition">
                  <input
                    type="text"
                    value={line.label}
                    onChange={e => updateExtraLine(idx, "label", e.target.value)}
                    placeholder="Label"
                    className="w-28 flex-shrink-0 px-2.5 py-2 bg-gray-50 border-r border-gray-200 text-xs font-bold text-gray-800 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={line.value}
                    onChange={e => updateExtraLine(idx, "value", e.target.value)}
                    placeholder="Value / Address"
                    className="flex-1 min-w-0 px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeExtraLine(idx)}
                  className="p-2 rounded-xl text-gray-500 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                  title="Remove line"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>

          {/* Footer Fields */}
          <div className="pt-1 space-y-2.5 border-t border-gray-200/70">
            <div className="pt-1">
              <label className="block text-[11px] font-bold text-gray-700 mb-1">Footer Email</label>
              <div className="flex rounded-xl border border-gray-200 overflow-hidden bg-white focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-400 transition">
                <input
                  type="text"
                  value={config.emailLabel ?? "Email"}
                  onChange={e => handleChange('emailLabel', e.target.value)}
                  placeholder="Label"
                  className="w-28 flex-shrink-0 px-2.5 py-2 bg-gray-50 border-r border-gray-200 text-xs font-bold text-gray-800 focus:outline-none"
                />
                <input
                  type="text"
                  value={config.email}
                  onChange={e => handleChange('email', e.target.value)}
                  placeholder="e.g. info@company.com"
                  className="flex-1 min-w-0 px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">Footer Website</label>
              <div className="flex rounded-xl border border-gray-200 overflow-hidden bg-white focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-400 transition">
                <input
                  type="text"
                  value={config.websiteLabel ?? "Website"}
                  onChange={e => handleChange('websiteLabel', e.target.value)}
                  placeholder="Label"
                  className="w-28 flex-shrink-0 px-2.5 py-2 bg-gray-50 border-r border-gray-200 text-xs font-bold text-gray-800 focus:outline-none"
                />
                <input
                  type="text"
                  value={config.website}
                  onChange={e => handleChange('website', e.target.value)}
                  placeholder="e.g. www.company.com"
                  className="flex-1 min-w-0 px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function DocumentFormatsPage() {
  const [selectedService, setSelectedService] = useState("isi");
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [fieldValues, setFieldValues] = useState({});
  const [mode, setMode] = useState("edit"); // "edit" | "preview"
  const [openFolders, setOpenFolders] = useState({ "Audit papers": true });
  const printRef = useRef(null);

  const [letterheadConfig, setLetterheadConfig] = useState({
    includeText: true,
    companyName: "",
    addressLabel: "Office",
    address: "",
    gstLabel: "GST No",
    gstNo: "",
    landlineLabel: "Landline",
    landline: "",
    contactLabel: "Contact no",
    contactNo: "",
    emailLabel: "Email",
    email: "",
    websiteLabel: "Website",
    website: "",
    extraLines: [],
  });

  const templates = getTemplatesByServiceType(selectedService);
  const rootTemplates = templates.filter(t => !t.folder);
  const folderGroups = templates.reduce((acc, t) => {
    if (!t.folder) return acc;
    if (!acc[t.folder]) acc[t.folder] = [];
    acc[t.folder].push(t);
    return acc;
  }, {});

  const toggleFolder = (folderName) => {
    setOpenFolders(prev => ({ ...prev, [folderName]: !prev[folderName] }));
  };

  const handleSelectTemplate = (t) => {
    setSelectedTemplate(t);
    setFieldValues({});
    setMode("edit");
  };

  const handleFieldChange = (fieldId, value) => {
    setFieldValues(prev => ({ ...prev, [fieldId]: value }));
  };

  const handlePrint = () => {
    const printContents = printRef.current?.innerHTML;
    if (!printContents) return;
    const w = window.open("", "_blank");
    w.document.write(`
      <html><head><title>${selectedTemplate?.name || "Document"}</title>
      <style>
        @page { margin: 0; size: A4; }
        body { font-family: 'Times New Roman', serif; font-size: 13px; line-height: 1.7; color: #111; padding: 50px 65px; margin: 0; box-sizing: border-box; }
        h2 { text-align:center; font-weight:bold; text-decoration:underline; font-size:15px; letter-spacing:0.05em; margin-bottom:26px; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #333; padding: 6px 8px; }
        .doc-field { padding: 1px 4px; font-weight: 600; }
        .flex { display: flex !important; }
        .justify-between { justify-content: space-between !important; }
        .items-start { align-items: flex-start !important; }
        .grid { display: grid !important; }
        .grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        .gap-8 { gap: 2rem !important; }
        .print-footer {
          position: fixed !important;
          bottom: 50px !important;
          left: 65px !important;
          right: 65px !important;
          margin-top: 0 !important;
        }
        @media print {
          @page { margin: 0; size: A4; }
          body { padding: 50px 65px; padding-bottom: 80px; }
          .doc-field { background: transparent !important; padding: 0; font-weight: inherit; }
        }
      </style>
      </head><body>${printContents}</body></html>
    `);
    w.document.close();
    w.focus();
    setTimeout(() => { w.print(); w.close(); }, 300);
  };

  const Renderer = selectedTemplate ? RENDERERS[selectedTemplate.id] : null;

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Page styles */}
      <style>{`
        .doc-body .doc-field {
          background: #fef08a;
          padding: 1px 6px;
          border-radius: 3px;
          font-weight: 600;
        }
        .doc-body { font-family: 'Times New Roman', serif; }
        @media print {
          .doc-body .doc-field {
            background: transparent !important;
            padding: 0;
            border-radius: 0;
            font-weight: inherit;
          }
        }
      `}</style>

      {/* Header */}
      <div className="bg-white/95 backdrop-blur-sm border-b border-gray-200/80 px-6 py-3.5 sticky top-0 z-10 shadow-xs">
        <div className="max-w-[1600px] w-full mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
              <Layers size={19} />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 leading-tight">Document Formats</h1>
              <p className="text-xs font-medium text-gray-600">Create, customize, and export official templates</p>
            </div>
          </div>

          {/* Service Types Segmented Switcher */}
          <div className="inline-flex items-center gap-1 p-1 bg-gray-100/90 border border-gray-200/80 rounded-xl overflow-x-auto">
            {Object.entries(SERVICE_CONFIG).map(([key, cfg]) => {
              const Icon = cfg.icon;
              const isActive = selectedService === key;
              const iconColors = {
                isi: "text-blue-600",
                fmcs: "text-purple-600",
                hallmarking: "text-amber-600",
                bis_crs: "text-emerald-600",
              };
              return (
                <button
                  key={key}
                  onClick={() => { setSelectedService(key); setSelectedTemplate(null); setFieldValues({}); }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "bg-white text-gray-900 shadow-sm ring-1 ring-gray-200/80"
                      : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
                  }`}
                >
                  <Icon size={15} className={isActive ? (iconColors[key] || "text-indigo-600") : "text-gray-500"} />
                  <span>{cfg.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 ml-0.5" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] w-full mx-auto p-4 md:p-6">
        <div className="flex flex-col lg:flex-row gap-6">

          {/* ── Left sidebar (Templates) ── */}
          <div className="w-full lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden sticky top-[100px]">
              <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-gray-50/70">
                <p className="text-[11px] font-bold text-gray-800 uppercase tracking-wider">Templates</p>
                <span className="text-[10px] bg-white border border-gray-200 text-gray-700 px-2 py-0.5 rounded-full font-bold">{templates.length}</span>
              </div>
              <div className="divide-y divide-gray-100/80 max-h-[calc(100vh-190px)] overflow-y-auto">
                {templates.length === 0 && (
                  <p className="px-4 py-8 text-xs text-center text-gray-500">No templates available.</p>
                )}
                {rootTemplates.map(t => (
                  <button key={t.id} onClick={() => handleSelectTemplate(t)}
                    className={`w-full text-left px-4 py-3 transition cursor-pointer group border-l-2 ${
                      selectedTemplate?.id === t.id ? "bg-indigo-50/70 border-indigo-600" : "border-transparent hover:bg-gray-50/80"
                    }`}>
                    <div className="flex items-start gap-2.5">
                      <div className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                        selectedTemplate?.id === t.id ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-500 group-hover:bg-indigo-50 group-hover:text-indigo-600"
                      }`}>
                        <FileText size={13} />
                      </div>
                      <p className={`text-xs font-semibold leading-snug pt-0.5 ${
                        selectedTemplate?.id === t.id ? "text-indigo-800" : "text-gray-800"
                      }`}>{t.name}</p>
                    </div>
                  </button>
                ))}
                {Object.entries(folderGroups).map(([folderName, folderTemplates]) => {
                  const isOpen = !!openFolders[folderName];
                  return (
                    <div key={folderName} className="bg-white">
                      <button
                        type="button"
                        onClick={() => toggleFolder(folderName)}
                        className="w-full text-left px-4 py-3 flex items-center justify-between hover:bg-gray-50/80 transition cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-6 h-6 rounded-lg bg-amber-50 border border-amber-200/60 text-amber-600 flex items-center justify-center flex-shrink-0">
                            {isOpen ? <FolderOpen size={13} /> : <Folder size={13} />}
                          </div>
                          <span className="text-xs font-bold text-gray-900">{folderName}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full font-bold">
                            {folderTemplates.length}
                          </span>
                          {isOpen ? <ChevronDown size={14} className="text-gray-500" /> : <ChevronRight size={14} className="text-gray-500" />}
                        </div>
                      </button>
                      {isOpen && (
                        <div className="bg-gray-50/40 divide-y divide-gray-100/70 border-t border-gray-100">
                          {folderTemplates.map((t, idx) => (
                            <button key={t.id} onClick={() => handleSelectTemplate(t)}
                              className={`w-full text-left pl-6 pr-3.5 py-2.5 transition cursor-pointer group border-l-2 ${
                                selectedTemplate?.id === t.id ? "bg-indigo-50/70 border-indigo-600" : "border-transparent hover:bg-gray-100/60"
                              }`}>
                              <div className="flex items-start gap-2.5">
                                <div className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 text-[10px] font-bold transition-colors ${
                                  selectedTemplate?.id === t.id ? "bg-indigo-600 text-white" : "bg-white border border-gray-200 text-gray-700 group-hover:border-indigo-300 group-hover:text-indigo-700"
                                }`}>
                                  {idx + 1}
                                </div>
                                <p className={`text-xs leading-snug pt-0.5 ${
                                  selectedTemplate?.id === t.id ? "text-indigo-800 font-bold" : "text-gray-800 font-semibold"
                                }`}>{t.name}</p>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ── Right panel ── */}
          <div className="flex-1 min-w-0">
            {!selectedTemplate ? (
              <div className="flex flex-col items-center justify-center h-96 bg-white rounded-2xl border border-dashed border-gray-200">
                <BookOpen size={40} className="text-gray-200 mb-4" />
                <p className="text-gray-400 font-semibold text-sm">Select a template to get started</p>
                <p className="text-gray-300 text-xs mt-1">Choose a service type and template from the left panel</p>
              </div>
            ) : (
              <div className="space-y-4">

                {/* Toolbar */}
                <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] text-indigo-600 uppercase font-bold tracking-wider mb-0.5">
                      {SERVICE_CONFIG[selectedTemplate.serviceType]?.label}
                      {selectedTemplate.folder ? ` / ${selectedTemplate.folder}` : ""}
                    </p>
                    <h2 className="text-sm font-bold text-gray-900 truncate">{selectedTemplate.name}</h2>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => setMode(mode === "edit" ? "preview" : "edit")}
                      className="flex-1 sm:flex-none items-center justify-center flex gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gray-100 text-gray-700 hover:bg-gray-200 transition cursor-pointer">
                      {mode === "edit" ? <><Eye size={13} /> Full Preview</> : <><Edit3 size={13} /> Edit Fields</>}
                    </button>
                    <button onClick={handlePrint}
                      className="flex-1 sm:flex-none items-center justify-center flex gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm transition cursor-pointer">
                      <Printer size={13} /> Print / Export PDF
                    </button>
                  </div>
                </div>

                <div className={`grid gap-4 ${mode === "edit" ? "grid-cols-1 xl:grid-cols-[410px_1fr]" : "grid-cols-1"}`}>

                  {/* Fields panel */}
                  {mode === "edit" && (
                    <div className="flex flex-col gap-4">
                      <LetterheadSettings config={letterheadConfig} setConfig={setLetterheadConfig} />
                      
                      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden flex-1">
                        <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2 bg-gray-50/70">
                          <Edit3 size={13} className="text-amber-500" />
                          <p className="text-xs font-bold text-gray-900">Document Fields</p>
                          <span className="ml-auto text-[10px] bg-amber-50 border border-amber-200/80 text-amber-700 px-2 py-0.5 rounded-full font-bold">
                            {selectedTemplate.fields.length} {selectedTemplate.fields.length === 1 ? "field" : "fields"}
                          </span>
                        </div>
                        <div className="p-4 space-y-3.5 max-h-[70vh] overflow-y-auto bg-gray-50/40">
                          {selectedTemplate.fields.length === 0 ? (
                            <p className="text-xs font-semibold text-gray-600 text-center py-6 bg-white rounded-xl border border-dashed border-gray-200">
                              Standard static format — ready to print or export.
                            </p>
                          ) : (
                            selectedTemplate.fields.map(field => (
                              <FieldInput
                                key={field.id}
                                field={field}
                                value={fieldValues[field.id] || ""}
                                onChange={val => handleFieldChange(field.id, val)}
                              />
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Document preview */}
                  <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden flex flex-col">
                    <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2 bg-gray-50/70">
                      <Eye size={14} className="text-indigo-500" />
                      <p className="text-xs font-bold text-gray-900">Document Preview</p>
                      <span className="text-[10px] bg-white border border-gray-200 text-gray-700 px-2 py-0.5 rounded font-semibold">A4</span>
                      <span className="ml-auto text-[10px] bg-yellow-50 text-yellow-700 border border-yellow-200 px-2 py-0.5 rounded font-bold flex items-center gap-1">
                        <span className="inline-block w-2 h-2 rounded-full bg-yellow-400" /> Dynamic fields
                      </span>
                    </div>
                    <div className="bg-slate-100/90 flex-1 overflow-auto p-3 sm:p-5 md:p-6 max-h-[78vh]">
                      <div className="w-max mx-auto" style={{ zoom: 0.75 }}>
                        <div ref={printRef} className="bg-white shadow-lg border border-gray-200" style={{ width: '210mm', minHeight: '297mm', padding: '60px 75px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
                          <div className="document-wrapper" style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                            
                            {/* Header */}
                            <div style={{ 
                              visibility: letterheadConfig.includeText ? 'visible' : 'hidden',
                              minHeight: letterheadConfig.includeText ? 'auto' : '120px',
                              marginBottom: '20px',
                              fontFamily: 'sans-serif',
                              fontSize: '13px'
                            }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                {/* Removed logo placeholder */}
                                <div style={{ textAlign: 'right', flex: 1 }}>
                                  {letterheadConfig.companyName && (
                                    <div style={{ color: '#1e3a8a', fontWeight: 'bold', fontSize: '18px', marginBottom: '4px', textTransform: 'uppercase' }}>
                                      {letterheadConfig.companyName}
                                    </div>
                                  )}
                                  {letterheadConfig.address && (
                                    <div>
                                      {(letterheadConfig.addressLabel ?? "Office").trim() && (
                                        <strong>{(letterheadConfig.addressLabel ?? "Office").trim()}:</strong>
                                      )}{" "}
                                      {letterheadConfig.address}
                                    </div>
                                  )}
                                  {(letterheadConfig.extraLines || []).filter(l => l.value?.trim()).map((line, i) => (
                                    <div key={i}>
                                      {line.label?.trim() && <strong>{line.label.trim()}:</strong>}{" "}
                                      {line.value}
                                    </div>
                                  ))}
                                  {letterheadConfig.gstNo && (
                                    <div>
                                      {(letterheadConfig.gstLabel ?? "GST No").trim() && (
                                        <strong>{(letterheadConfig.gstLabel ?? "GST No").trim()}:</strong>
                                      )}{" "}
                                      {letterheadConfig.gstNo}
                                    </div>
                                  )}
                                  {letterheadConfig.landline && (
                                    <div>
                                      {(letterheadConfig.landlineLabel ?? "Landline").trim() && (
                                        <strong>{(letterheadConfig.landlineLabel ?? "Landline").trim()}:</strong>
                                      )}{" "}
                                      {letterheadConfig.landline}
                                    </div>
                                  )}
                                  {letterheadConfig.contactNo && (
                                    <div>
                                      {(letterheadConfig.contactLabel ?? "Contact no").trim() && (
                                        <strong>{(letterheadConfig.contactLabel ?? "Contact no").trim()}:</strong>
                                      )}{" "}
                                      {letterheadConfig.contactNo}
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div style={{ borderBottom: (letterheadConfig.companyName || letterheadConfig.address || letterheadConfig.gstNo || letterheadConfig.landline || letterheadConfig.contactNo || (letterheadConfig.extraLines || []).some(l => l.value?.trim())) ? '2px solid #1e3a8a' : 'none', marginTop: '10px' }} />
                            </div>

                            {/* Document Body */}
                            <div style={{ flex: 1 }}>
                              {Renderer ? <Renderer fields={fieldValues} /> : (
                                <p className="text-sm text-gray-400 text-center py-10">No renderer for this template.</p>
                              )}
                            </div>

                            {/* Footer */}
                            <div className="print-footer" style={{ 
                              visibility: letterheadConfig.includeText ? 'visible' : 'hidden',
                              marginTop: '40px',
                              paddingTop: '10px',
                              borderTop: (letterheadConfig.email || letterheadConfig.website) ? '1px dashed #333' : 'none',
                              display: 'flex',
                              justifyContent: 'space-between',
                              fontSize: '13px',
                              fontFamily: 'sans-serif'
                            }}>
                              <div>
                                {letterheadConfig.email && (
                                  <>
                                    {(letterheadConfig.emailLabel ?? "Email").trim() && (
                                      <strong>{(letterheadConfig.emailLabel ?? "Email").trim()}:</strong>
                                    )}{" "}
                                    {letterheadConfig.email}
                                  </>
                                )}
                              </div>
                              <div>
                                {letterheadConfig.website && (
                                  <>
                                    {(letterheadConfig.websiteLabel ?? "Website").trim() && (
                                      <strong>{(letterheadConfig.websiteLabel ?? "Website").trim()}:</strong>
                                    )}{" "}
                                    {letterheadConfig.website}
                                  </>
                                )}
                              </div>
                            </div>
                            
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
