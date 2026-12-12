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

function InspectionResultsTable({ rows }) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", tableLayout: "fixed" }}>
      <thead>
        <tr>
          <th style={{ border: "1px solid #333", padding: "7px 6px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "10%" }}>S.No</th>
          <th style={{ border: "1px solid #333", padding: "7px 8px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "26%" }}>Parameters to<br />be checked</th>
          <th style={{ border: "1px solid #333", padding: "7px 8px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "23%" }}>Specified<br />(Value)</th>
          <th style={{ border: "1px solid #333", padding: "7px 8px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "21%" }}>Observed<br />(Value)</th>
          <th style={{ border: "1px solid #333", padding: "7px 8px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "20%" }}>Remarks</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} style={{ height: "42px" }}>
            <td style={{ border: "1px solid #333", padding: "6px", textAlign: "center", verticalAlign: "middle" }}>{r.sn || ""}</td>
            <td style={{ border: "1px solid #333", padding: "6px 8px", verticalAlign: "middle" }}>{r.parameter || ""}</td>
            <td style={{ border: "1px solid #333", padding: "6px 8px", textAlign: "center", verticalAlign: "middle" }}>{r.specified || ""}</td>
            <td style={{ border: "1px solid #333", padding: "6px 8px", verticalAlign: "middle" }} />
            <td style={{ border: "1px solid #333", padding: "6px 8px", verticalAlign: "middle" }} />
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function HallmarkingGoodsReceiptInspectionDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 5;
  const rows = Array.from({ length: totalRows }, () => ({}));

  return (
    <div className="doc-body font-serif text-[13px] text-gray-900" style={{ lineHeight: "1.6" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "none", fontSize: "16px", marginBottom: "28px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
        GOODS RECEIPT/INSPECTION RECORD
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px 24px", marginBottom: "34px", fontWeight: "bold", fontSize: "12.5px" }}>
        <div>
          Supplier Name: {f.supplierName ? <span className="doc-field">{f.supplierName}</span> : "........................."}
        </div>
        <div>
          Date of Inspection : {f.dateOfInspection ? <span className="doc-field">{f.dateOfInspection}</span> : "......................."}
        </div>
        <div>
          Address : {f.address ? <span className="doc-field">{f.address}</span> : "..............................."}
        </div>
        <div>
          Item Name : {f.itemName ? <span className="doc-field">{f.itemName}</span> : "..........................."}
        </div>
        <div>
          Invoice/Bill No: {f.invoiceNo ? <span className="doc-field">{f.invoiceNo}</span> : "........................."}
        </div>
        <div>
          Quantity Received : {f.quantityReceived ? <span className="doc-field">{f.quantityReceived}</span> : "....................."}
        </div>
      </div>

      <p style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "14px", marginBottom: "22px", textTransform: "uppercase" }}>
        INSPECTION RESULTS
      </p>

      <InspectionResultsTable rows={rows} />

      <div style={{ marginTop: "90px", fontWeight: "bold", fontSize: "13px" }}>
        Signature of Q.Mgr. ___________________
      </div>
    </div>
  );
}

function HallmarkingTestingWaterAcidDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 15;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-serif text-[11.5px] text-gray-900" style={{ lineHeight: "1.3" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "none", fontSize: "14px", marginBottom: "18px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
        TESTING OF DISTILLED WATER AND NITRIC ACID
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 18px 1fr", marginBottom: "6px", fontWeight: "bold", fontSize: "12.5px", textAlign: "center" }}>
        <div>DISTILLED WATER</div>
        <div />
        <div>NITRIC ACID</div>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10.5px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "600", width: "9%" }}>Date</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "600", width: "16%" }}>Halides Presence</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "600", width: "23%" }}>Suspended Material Presence</th>
            <th style={{ border: "1px solid #333", borderTop: "none", borderBottom: "none", width: "4%" }} />
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "600", width: "9%" }}>Date</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "600", width: "16%" }}>Halides Presence</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "600", width: "23%" }}>Suspended Material Presence</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, i) => (
            <tr key={i} style={{ height: "30px" }}>
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", borderTop: "none", borderBottom: i === rows.length - 1 ? "1px solid #333" : "none" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingHandlingOverSamplesDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 20;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-serif text-[12px] text-gray-900" style={{ lineHeight: "1.35" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "14px", letterSpacing: "0.02em", textTransform: "none" }}>
        Handling Over of Samples
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "bold", width: "7%" }}>S.No.</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "bold", width: "11%" }}>Date</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "bold", width: "13%" }}>Job Card No.</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "bold", width: "13%" }}>Lot No.</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "bold", width: "22%" }}>Description (Item)</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "bold", width: "16%" }}>No of Pieces</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "bold", width: "18%" }}>Total Weight</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, i) => (
            <tr key={i} style={{ height: "28px" }}>
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingIncomingInspectionWaterDoc({ fields }) {
  const f = fields;
  const rows = [
    { sn: "1.", parameter: "Brand", specified: "As per order" },
    { sn: "2.", parameter: "Halides Check", specified: "No any suspended material presents" },
    { sn: "3.", parameter: "Quantity", specified: "As per Bill" },
    {},
    {},
  ];

  return (
    <div className="doc-body font-serif text-[13px] text-gray-900" style={{ lineHeight: "1.6" }}>
      <div style={{ textAlign: "center", fontWeight: "bold", marginBottom: "28px" }}>
        <div style={{ fontSize: "16px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
          INCOMING INSPECTION RECORD
        </div>
        <div style={{ fontSize: "14px", marginTop: "4px", textTransform: "uppercase" }}>
          (FOR DISTILLED WATER)
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px 24px", marginBottom: "34px", fontWeight: "bold", fontSize: "12.5px" }}>
        <div>
          Name of Supplier: {f.supplierName ? <span className="doc-field">{f.supplierName}</span> : "........................."}
        </div>
        <div>
          Date of Inspection : {f.dateOfInspection ? <span className="doc-field">{f.dateOfInspection}</span> : "......................."}
        </div>
        <div style={{ gridColumn: "span 2" }}>
          Address : {f.address ? <span className="doc-field">{f.address}</span> : "........................................................"}
        </div>
        <div>
          Invoice/Bill No: {f.invoiceNo ? <span className="doc-field">{f.invoiceNo}</span> : "........................."}
        </div>
        <div>
          Quantity Received : {f.quantityReceived ? <span className="doc-field">{f.quantityReceived}</span> : "....................."}
        </div>
      </div>

      <p style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "14px", marginBottom: "22px", textTransform: "uppercase" }}>
        INSPECTION RESULTS
      </p>

      <InspectionResultsTable rows={rows} />

      <div style={{ marginTop: "90px", fontWeight: "bold", fontSize: "13px" }}>
        Signature of Q.Mgr. ___________________
      </div>
    </div>
  );
}

function HallmarkingIncomingInspectionMetalsDoc({ fields }) {
  const f = fields;
  const rows = [
    { sn: "1.", parameter: "Purity /Fineness(\u2030)", specified: "" },
    { sn: "2.", parameter: "Test Certificate No", specified: "" },
    {},
    {},
    {},
  ];

  return (
    <div className="doc-body font-serif text-[13px] text-gray-900" style={{ lineHeight: "1.6" }}>
      <div style={{ textAlign: "center", fontWeight: "bold", marginBottom: "28px" }}>
        <div style={{ fontSize: "16px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
          INCOMING INSPECTION RECORD
        </div>
        <div style={{ fontSize: "14px", marginTop: "4px", textTransform: "uppercase" }}>
          (FOR METALS)
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px 24px", marginBottom: "34px", fontWeight: "bold", fontSize: "12.5px" }}>
        <div>
          Tested By: {f.testedBy ? <span className="doc-field">{f.testedBy}</span> : "............................."}
        </div>
        <div>
          Date of Inspection: {f.dateOfInspection ? <span className="doc-field">{f.dateOfInspection}</span> : "......................."}
        </div>
        <div>
          Address : {f.address ? <span className="doc-field">{f.address}</span> : "..............................."}
        </div>
        <div>
          Metal Name: {f.metalName ? <span className="doc-field">{f.metalName}</span> : "..........................."}
        </div>
        <div>
          Invoice/Bill No: {f.invoiceNo ? <span className="doc-field">{f.invoiceNo}</span> : "........................."}
        </div>
        <div>
          Quantity Received: {f.quantityReceived ? <span className="doc-field">{f.quantityReceived}</span> : "....................."}
        </div>
      </div>

      <p style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "14px", marginBottom: "22px", textTransform: "uppercase" }}>
        INSPECTION RESULTS
      </p>

      <InspectionResultsTable rows={rows} />

      <div style={{ marginTop: "90px", fontWeight: "bold", fontSize: "13px" }}>
        Signature of Q.Mgr. ___________________
      </div>
    </div>
  );
}

function HallmarkingIncomingInspectionNitricAcidDoc({ fields }) {
  const f = fields;
  const rows = [
    { sn: "1.", parameter: "Brand", specified: "As per order" },
    { sn: "2", parameter: "Specific Gravity", specified: "1.2 Sp.Gr./1.3 Sp. Gr." },
    { sn: "3", parameter: "Halides Check", specified: "No any suspended material presents" },
    { sn: "4", parameter: "Quantity", specified: "As per Bill" },
    {},
  ];

  return (
    <div className="doc-body font-serif text-[13px] text-gray-900" style={{ lineHeight: "1.6" }}>
      <div style={{ textAlign: "center", fontWeight: "bold", marginBottom: "28px" }}>
        <div style={{ fontSize: "16px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
          INCOMING INSPECTION RECORD
        </div>
        <div style={{ fontSize: "14px", marginTop: "4px", textTransform: "uppercase" }}>
          (FOR NITRIC ACID)
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px 24px", marginBottom: "34px", fontWeight: "bold", fontSize: "12.5px" }}>
        <div>
          Name of Supplier: {f.supplierName ? <span className="doc-field">{f.supplierName}</span> : "........................."}
        </div>
        <div>
          Date of Inspection : {f.dateOfInspection ? <span className="doc-field">{f.dateOfInspection}</span> : "......................."}
        </div>
        <div style={{ gridColumn: "span 2" }}>
          Address : {f.address ? <span className="doc-field">{f.address}</span> : "........................................................"}
        </div>
        <div>
          Invoice/Bill No: {f.invoiceNo ? <span className="doc-field">{f.invoiceNo}</span> : "........................."}
        </div>
        <div>
          Quantity Received : {f.quantityReceived ? <span className="doc-field">{f.quantityReceived}</span> : "....................."}
        </div>
      </div>

      <p style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "14px", marginBottom: "22px", textTransform: "uppercase" }}>
        INSPECTION RESULTS
      </p>

      <InspectionResultsTable rows={rows} />

      <div style={{ marginTop: "90px", fontWeight: "bold", fontSize: "13px" }}>
        Signature of Q.Mgr. ___________________
      </div>
    </div>
  );
}

function HallmarkingIntermediateCheckAssayBalanceDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 5;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-serif text-[13px] text-gray-900" style={{ lineHeight: "1.5" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "none", fontSize: "16px", marginBottom: "30px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
        INTERMEDIATE CHECK OF ASSAY BALANCE
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "16px 24px", marginBottom: "36px", fontWeight: "bold", fontSize: "12.5px" }}>
        <div>
          Equipment Name : {f.equipmentName ? <span className="doc-field">{f.equipmentName}</span> : "............................."}
        </div>
        <div>
          Date of Checking : {f.dateOfChecking ? <span className="doc-field">{f.dateOfChecking}</span> : "....................."}
        </div>
        <div>
          S. No: {f.serialNo ? <span className="doc-field">{f.serialNo}</span> : "..............................................."}
        </div>
        <div>
          Make /Model No. {f.makeModelNo ? <span className="doc-field">{f.makeModelNo}</span> : "......................."}
        </div>
      </div>

      <p style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "14px", marginBottom: "20px", textTransform: "uppercase" }}>
        TEST RESULTS
      </p>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "11%" }}>
              Date
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "22%" }}>
              Test Weight.<br />(Value)<br /><span style={{ fontWeight: "normal" }}>in (gm)</span>
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "22%" }}>
              Observed<br />(Value)<br /><span style={{ fontWeight: "normal" }}>in (gm)</span>
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "23%" }}>
              Deviations<br />(Value)<br /><span style={{ fontWeight: "normal" }}>in (gm)</span>
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "22%" }}>
              Remarks
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, i) => (
            <tr key={i} style={{ height: "38px" }}>
              <td style={{ border: "1px solid #333", padding: "5px" }} />
              <td style={{ border: "1px solid #333", padding: "5px" }} />
              <td style={{ border: "1px solid #333", padding: "5px" }} />
              <td style={{ border: "1px solid #333", padding: "5px" }} />
              <td style={{ border: "1px solid #333", padding: "5px" }} />
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "90px", fontWeight: "bold", fontSize: "13px" }}>
        <span>Signature of Assay Master</span>
        <span>Signature of Q.Mgr/CEO</span>
      </div>
    </div>
  );
}

function HallmarkingIntermediateCheckXrfDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 13;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-serif text-[12.5px] text-gray-900" style={{ lineHeight: "1.4" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "none", fontSize: "16px", marginBottom: "24px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
        INTERMEDIATE CHECK OF XRF
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "12px 24px", marginBottom: "22px", fontWeight: "bold", fontSize: "12px" }}>
        <div>
          Equipment Name : {f.equipmentName ? <span className="doc-field">{f.equipmentName}</span> : "............................."}
        </div>
        <div>
          Date of Checking : {f.dateOfChecking ? <span className="doc-field">{f.dateOfChecking}</span> : "....................."}
        </div>
        <div style={{ gridColumn: "span 2" }}>
          Make /Model No. {f.makeModelNo ? <span className="doc-field">{f.makeModelNo}</span> : "......................."}
        </div>
      </div>

      <p style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "14px", marginBottom: "18px", textTransform: "uppercase" }}>
        TEST RESULT
      </p>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11.5px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "6px 5px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "11%" }}>
              S.No
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "23%" }}>
              Fineness Value in<br />test certificate
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "22%" }}>
              Observed<br />(Value)
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "22%" }}>
              Deviations<br />(Value)
            </th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "22%" }}>
              Remarks
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, i) => (
            <tr key={i} style={{ height: "34px" }}>
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "56px", fontWeight: "bold", fontSize: "13px" }}>
        <span>Signature of XRF Master</span>
        <span>Signature of Q.Mgr</span>
      </div>
    </div>
  );
}

function HallmarkingJobCardDoc({ fields }) {
  const f = fields;
  return (
    <div className="doc-body font-serif text-[13px] text-gray-900" style={{ lineHeight: "1.5" }}>
      {/* Top Job Card Box */}
      <div style={{ border: "1px solid #333", padding: "20px 18px 14px 18px", marginBottom: "8px" }}>
        <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "16px", marginBottom: "18px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
          JOB CARD
        </h2>

        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "14px", fontSize: "13px" }}>
          <div>
            Date {f.date ? <span className="doc-field">{f.date}</span> : "________________"}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "38px", fontSize: "13px" }}>
          <div>
            Job Card No.{f.jobCardNo ? <span className="doc-field">{f.jobCardNo}</span> : "______________________"}
          </div>
          <div>
            Box No.{f.boxNo ? <span className="doc-field">{f.boxNo}</span> : "________________"}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px" }}>
          <div>
            Gross Weight.{f.grossWeight ? <span className="doc-field">{f.grossWeight}</span> : "__________________"}
          </div>
          <div>
            Total Pieces.{f.totalPieces ? <span className="doc-field">{f.totalPieces}</span> : "_____________________________"}
          </div>
        </div>
      </div>

      {/* Process Table */}
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12.5px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "8px 6px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "16%" }}>
              Process
            </th>
            <th style={{ border: "1px solid #333", padding: "8px 6px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "16%" }}>
              XRF<br />Section
            </th>
            <th style={{ border: "1px solid #333", padding: "8px 6px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "17%" }}>
              Sampling<br />Section
            </th>
            <th style={{ border: "1px solid #333", padding: "8px 6px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "17%" }}>
              Assaying<br />Section
            </th>
            <th style={{ border: "1px solid #333", padding: "8px 6px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "17%" }}>
              Laser Marking<br />Section
            </th>
            <th style={{ border: "1px solid #333", padding: "8px 6px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "17%" }}>
              Delivery<br />Section
            </th>
          </tr>
        </thead>
        <tbody>
          <tr style={{ height: "80px" }}>
            <td style={{ border: "1px solid #333", padding: "6px 6px", verticalAlign: "top", fontWeight: "bold", fontSize: "12px" }}>
              Sign of System I/C
            </td>
            <td style={{ border: "1px solid #333", padding: "6px" }} />
            <td style={{ border: "1px solid #333", padding: "6px" }} />
            <td style={{ border: "1px solid #333", padding: "6px" }} />
            <td style={{ border: "1px solid #333", padding: "6px" }} />
            <td style={{ border: "1px solid #333", padding: "6px" }} />
          </tr>
        </tbody>
      </table>
    </div>
  );
}

const DEFAULT_EXTERNAL_DOCUMENTS = [
  {
    sn: "1.",
    name: "General Requirements for competence of assaying and Hallmarking Centres",
    docNo: "IS 15820:2024",
  },
  {
    sn: "2.",
    name: "Gold and gold alloys, jewellery and artefacts \u2013 fineness and marking \u2013 specification",
    docNo: "IS 1417:2016",
  },
  {
    sn: "3.",
    name: "Determination of gold in gold bullion, Gold alloys and gold jewellery/artefacts - cupellation(fire assay) method",
    docNo: "IS 1418:2009",
  },
];

function HallmarkingListOfExternalDocumentsDoc({ fields }) {
  const f = fields;
  const hasCustom = Array.isArray(f.documents) && f.documents.length > 0;
  const rows = hasCustom ? f.documents : DEFAULT_EXTERNAL_DOCUMENTS;

  return (
    <div className="doc-body font-serif text-[13px] text-gray-900" style={{ lineHeight: "1.5" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "16px", marginBottom: "38px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
        LIST OF EXTERNAL DOCUMENTS
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12.5px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "8px 6px", textAlign: "center", fontWeight: "bold", width: "11%" }}>
              S.No.
            </th>
            <th style={{ border: "1px solid #333", padding: "8px 10px", textAlign: "center", fontWeight: "bold", width: "61%" }}>
              Name of Document
            </th>
            <th style={{ border: "1px solid #333", padding: "8px 8px", textAlign: "center", fontWeight: "bold", width: "28%" }}>
              Document No.
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", padding: "14px 6px", textAlign: "center", verticalAlign: "top" }}>
                {hasCustom && row.sn ? <span className="doc-field">{row.sn}</span> : (row.sn || "")}
              </td>
              <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", padding: "14px 12px", textAlign: "center", verticalAlign: "top" }}>
                {hasCustom && row.name ? <span className="doc-field">{row.name}</span> : (row.name || "")}
              </td>
              <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", padding: "14px 8px", textAlign: "center", verticalAlign: "top" }}>
                {hasCustom && row.docNo ? <span className="doc-field">{row.docNo}</span> : (row.docNo || "")}
              </td>
            </tr>
          ))}
          <tr style={{ height: "140px" }}>
            <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", borderBottom: "1px solid #333" }} />
            <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", borderBottom: "1px solid #333" }} />
            <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", borderBottom: "1px solid #333" }} />
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function getDefaultMrmMinutesRows(iqaDate) {
  const dateStr = iqaDate?.trim() || "__________";
  return [
    {
      sn: "1",
      agenda: "Reports from Assaying & Hallmarking Centre",
      discussion: "Assaying and hallmarking is being done satisfactorily",
      actionRequired: "-",
      responsibility: "",
      targetDate: "-",
      remarks: "Assaying Report found Satisfactory",
    },
    {
      sn: "2",
      agenda: "IQA & External Audits",
      discussion: "Discussion on Non Conformities raised during internal audit carried out by us and preparedness for BIS Pre-Audit",
      actionRequired: `IQA was conducted on ${dateStr}\n03 NCs raised during IQA audit\n\nMR will follow with BIS for Pre audit of Centre`,
      responsibility: "",
      targetDate: "",
      remarks: "Corrective action taken on NC and NCs has been closed",
    },
    {
      sn: "3",
      agenda: "Corrective & Preventive action",
      discussion: "Discussion on corrective & preventive action as a result of IQA",
      actionRequired: "Corrective and Preventive action has been taken\nIt Will be taken when required",
      responsibility: "",
      targetDate: "",
      remarks: "-",
    },
    {
      sn: "4",
      agenda: "Results of proficiency testing & inter laboratory comparison",
      discussion: "Interlab comparison will be carried out\nMR will follow these process and wait for results",
      actionRequired: "-",
      responsibility: "",
      targetDate: "",
      remarks: "-",
    },
    {
      sn: "5",
      agenda: "Changes to system as a result of change in type or volume",
      discussion: "No any Changes required\nthe Centre is new",
      actionRequired: "-",
      responsibility: "-",
      targetDate: "-",
      remarks: "-",
    },
    {
      sn: "6",
      agenda: "Complaints & feedbacks from clients",
      discussion: "No complaints receive as the centre is new",
      actionRequired: "-",
      responsibility: "-",
      targetDate: "-",
      remarks: "-",
    },
    {
      sn: "7",
      agenda: "Resource requirement training, QC etc",
      discussion: "ISO, Training of Assaying, XRF, Laser, Sampling and Scrapping provided to Concern Person",
      actionRequired: "-",
      responsibility: "-",
      targetDate: "",
      remarks: "-",
    },
    {
      sn: "8",
      agenda: "Suitabilities of policies & procedures",
      discussion: "To be amended if required or guided by BIS",
      actionRequired: "-",
      responsibility: "-",
      targetDate: "-",
      remarks: "-",
    },
    {
      sn: "9",
      agenda: "Recommendation For Improvements",
      discussion: "No Any Recommendation",
      actionRequired: "-",
      responsibility: "-",
      targetDate: "-",
      remarks: "-",
    },
    {
      sn: "10",
      agenda: "Any other point with the permission of chair person",
      discussion: "No any Other point",
      actionRequired: "-",
      responsibility: "-",
      targetDate: "-",
      remarks: "-",
    },
  ];
}

function HallmarkingMrmMinutesDoc({ fields }) {
  const f = fields;
  const hasCustom = Array.isArray(f.rows) && f.rows.length > 0;
  const rows = hasCustom ? f.rows : getDefaultMrmMinutesRows(f.iqaDate);

  return (
    <div className="doc-body font-serif text-[10.5px] text-gray-900" style={{ lineHeight: "1.3" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "14px", marginBottom: "12px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        MINUTES OF M R M
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "9.5px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", fontWeight: "600", fontSize: "9px", width: "5%" }}>S.NO.</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "600", fontSize: "9px", width: "15%" }}>AGENDA POINTS</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "600", fontSize: "9px", width: "20%" }}>DISCUSSION</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "600", fontSize: "9px", width: "20%" }}>ACTION REQUIRED<br />(IF ANY)</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", fontWeight: "600", fontSize: "8.5px", width: "15%", whiteSpace: "nowrap" }}>RESPONSIBILITY</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", fontWeight: "600", fontSize: "9px", width: "9%" }}>TARGET<br />DATE</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "600", fontSize: "9px", width: "16%" }}>REMARKS AND<br />FOLLOW UP ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              <td style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", verticalAlign: "top" }}>{row.sn || ""}</td>
              <td style={{ border: "1px solid #333", padding: "5px 5px", verticalAlign: "top", whiteSpace: "pre-line" }}>{row.agenda || ""}</td>
              <td style={{ border: "1px solid #333", padding: "5px 5px", verticalAlign: "top", whiteSpace: "pre-line" }}>{row.discussion || ""}</td>
              <td style={{ border: "1px solid #333", padding: "5px 5px", verticalAlign: "top", whiteSpace: "pre-line" }}>{row.actionRequired || ""}</td>
              <td style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", verticalAlign: "top" }}>{row.responsibility || ""}</td>
              <td style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", verticalAlign: "top" }}>{row.targetDate || ""}</td>
              <td style={{ border: "1px solid #333", padding: "5px 5px", verticalAlign: "top", whiteSpace: "pre-line" }}>{row.remarks || ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const DEFAULT_MRM_AGENDA_ITEMS = [
  "Reports from the testing and hall marking section",
  "Finding of IQA and External audit and adverse trends",
  "Corrective and preventive Action",
  "Results of proficiency testing and / or interlaboratory comparison",
  "Changes to the system as a result of change in the type or volume",
  "Complaints and feedback from clients",
  "Resources requirements, training QC etc.",
  "Suitability of Policies and Procedures.",
  "Recommendations For Improvements.",
  "Any other point with the permission of the chair",
];

function HallmarkingMrmAgendaDoc({ fields }) {
  const f = fields;
  const enteredPersons = Array.isArray(f.persons) ? f.persons : [];
  const personRows = enteredPersons.length > 0 ? enteredPersons : Array.from({ length: 9 }, () => ({ name: "" }));

  return (
    <div className="doc-body font-serif text-[12px] text-gray-900" style={{ lineHeight: "1.45" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "18px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
        AGENDA FOR MANAGEMENT REVIEW MEETING
      </h2>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px", fontSize: "13px" }}>
        <div>
          MRM No.{" "}
          <span style={{ textDecoration: "underline" }}>
            {f.mrmNo ? <span className="doc-field">{f.mrmNo}</span> : "___________"}
          </span>
        </div>
        <div>
          Date :{" "}
          <span style={{ textDecoration: "underline" }}>
            {f.date ? <span className="doc-field">{f.date}</span> : "____________"}
          </span>
        </div>
      </div>

      <p style={{ marginBottom: "22px", fontSize: "12.5px" }}>
        The following persons are required to attend the M.R.M. on{" "}
        <span style={{ textDecoration: "underline" }}>
          {f.meetingDate ? <span className="doc-field">{f.meetingDate}</span> : "____________"}
        </span>
        {" "}at{" "}
        <span style={{ textDecoration: "underline" }}>
          {f.meetingTime ? <span className="doc-field">{f.meetingTime}</span> : "__________"}
        </span>
      </p>

      <div style={{ textAlign: "right", marginBottom: "8px", fontSize: "12.5px" }}>
        Signature : .........................
      </div>

      {/* Persons Table */}
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", marginBottom: "16px", tableLayout: "fixed" }}>
        <tbody>
          {personRows.map((p, i) => (
            <tr key={i} style={{ height: "28px" }}>
              <td style={{ border: "1px solid #333", padding: "4px 6px", textAlign: "center", width: "10%" }}>
                {i + 1}
              </td>
              <td style={{ border: "1px solid #333", padding: "4px 10px", width: "90%" }}>
                {p.name ? <span className="doc-field">{p.name}</span> : ""}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Agenda Items Table */}
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", tableLayout: "fixed" }}>
        <tbody>
          {DEFAULT_MRM_AGENDA_ITEMS.map((item, i) => (
            <tr key={i} style={{ height: "28px" }}>
              <td style={{ border: "1px solid #333", padding: "4px 6px", textAlign: "center", width: "10%" }}>
                {i + 1}
              </td>
              <td style={{ border: "1px solid #333", padding: "4px 10px", width: "90%" }}>
                {item}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingNonConformityRegisterDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 20;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-serif text-[11.5px] text-gray-900" style={{ lineHeight: "1.3" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "14px", marginBottom: "14px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
        NON- CONFORMITY REGISTER
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10.5px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "6px 3px", textAlign: "center", fontWeight: "bold", width: "6%" }}>S.NO.</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "bold", width: "11%" }}>Job Card<br />No.</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "bold", width: "16%" }}>Receipt No. &amp; Job<br />Card No.</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "bold", width: "15%" }}>Stage of Non<br />Conformity</th>
            <th style={{ border: "1px solid #333", padding: "6px 5px", textAlign: "center", fontWeight: "bold", width: "19%" }}>Nature of Non Conformity</th>
            <th style={{ border: "1px solid #333", padding: "6px 5px", textAlign: "center", fontWeight: "bold", width: "21%" }}>Action for disposal</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "bold", width: "12%" }}>Remarks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, i) => (
            <tr key={i} style={{ height: "28px" }}>
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px" }} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingOriginalObservationCalculationDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 20;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-serif text-[10.5px] text-gray-900" style={{ lineHeight: "1.25" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "none", fontSize: "14px", marginBottom: "14px", letterSpacing: "0.02em", textTransform: "none" }}>
        Original Observation and Calculation
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "9.5px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "5%" }}>S.No.</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "7%" }}>Date</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "9%" }}>Job Card No.</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "7%" }}>Lot No.</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "8%" }}>No of pieces</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "11%" }}>Wt of<br />Jewellery</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "10%" }}>Wt of<br />Scrapping</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "11%" }}>Wt after<br />Scrapping</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "10%" }}>Wt of Cornet</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "12%" }}>Method of<br />Removal of<br />Sample</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "10%" }}>Signature</th>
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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingPackingListDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 10;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-serif text-[12.5px] text-gray-900" style={{ lineHeight: "1.5" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "14px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        PACKING LIST
      </h2>

      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "8px", paddingRight: "80px" }}>
        <span>Date:- {f.date ? <span className="doc-field">{f.date}</span> : ""}</span>
      </div>

      <div style={{ spaceY: "10px", marginBottom: "16px", lineHeight: "2.1" }}>
        <div>
          From Name of Jeweler {f.jewelerName ? <span className="doc-field">{f.jewelerName}</span> : "__________________________________________________"}
        </div>
        <div>
          Address {f.address ? <span className="doc-field">{f.address}</span> : "______________________________________________________________"}
        </div>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <span>CML/No.: {f.cmlNo ? <span className="doc-field">{f.cmlNo}</span> : "_________________"}</span>
          <span>Valid Date: {f.validDate ? <span className="doc-field">{f.validDate}</span> : "_________________"}</span>
        </div>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <span>Issue Voucher No.: {f.issueVoucher ? <span className="doc-field">{f.issueVoucher}</span> : "___________________________"}</span>
          <span>Tel No.: {f.telNo ? <span className="doc-field">{f.telNo}</span> : "_____________________"}</span>
        </div>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", marginBottom: "18px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "normal", width: "9%" }}>Sr.<br />No.</th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "center", fontWeight: "normal", width: "30%" }}>Name of<br />Jewellery</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "normal", width: "12%" }}>No of<br />Pieces</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "normal", width: "15%" }}>Declared<br />Purity</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "normal", width: "15%" }}>Weight</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "normal", width: "19%" }}>Remark</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, i) => (
            <tr key={i} style={{ height: "26px" }}>
              <td style={{ border: "1px solid #333", padding: "3px 4px", textAlign: "center" }}>{i + 1}</td>
              <td style={{ border: "1px solid #333", padding: "3px 6px" }} />
              <td style={{ border: "1px solid #333", padding: "3px 4px" }} />
              <td style={{ border: "1px solid #333", padding: "3px 4px" }} />
              <td style={{ border: "1px solid #333", padding: "3px 4px" }} />
              <td style={{ border: "1px solid #333", padding: "3px 4px" }} />
            </tr>
          ))}
          <tr style={{ height: "26px" }}>
            <td style={{ border: "1px solid #333", padding: "3px 4px" }} />
            <td style={{ border: "1px solid #333", padding: "3px 6px", textAlign: "center" }}>Total</td>
            <td style={{ border: "1px solid #333", padding: "3px 4px" }} />
            <td style={{ border: "1px solid #333", padding: "3px 4px" }} />
            <td style={{ border: "1px solid #333", padding: "3px 4px" }} />
            <td style={{ border: "1px solid #333", padding: "3px 4px" }} />
          </tr>
        </tbody>
      </table>

      <div style={{ marginBottom: "50px", fontSize: "12.5px", lineHeight: "1.7" }}>
        <div style={{ textDecoration: "underline", marginBottom: "4px" }}>Note :-</div>
        <div style={{ paddingLeft: "18px", marginBottom: "10px" }}>
          &bull; The above Jeweler &amp; Artifacts are made in accordance with IS 1417 : 2016
        </div>
        <div>
          Delivery by Angdia Name {f.angdiaName ? <span className="doc-field">{f.angdiaName}</span> : ".................."}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12.5px" }}>
        <span>Jewellers Sign.</span>
        <span>Receiver&apos;s Sign.</span>
      </div>
    </div>
  );
}

const PREVENTIVE_MAINTENANCE_UTILITY_DATA = [
  {
    sn: "1",
    machine: "Air Conditioners",
    rows: [
      { daily: "Cleaning", weekly: "Water Pipe Cleaning", monthly: "" },
      { daily: "", weekly: "Electric Connection Check", monthly: "" },
      { daily: "", weekly: "", monthly: "" },
    ],
  },
  {
    sn: "2",
    machine: "Generator",
    rows: [
      { daily: "Cleaning", weekly: "Clean Air Filter", monthly: "Oil Checking" },
      { daily: "Check Water Level", weekly: "Battery Water Level", monthly: "" },
      { daily: "Check Oil Level", weekly: "Clean Battery Term", monthly: "" },
      { daily: "Check Belt Tension", weekly: "& Greasing", monthly: "" },
      { daily: "All Meter Cleaning", weekly: "", monthly: "" },
    ],
  },
  {
    sn: "3",
    machine: "UPS",
    rows: [
      { daily: "Cleaning", weekly: "Electric Connection check", monthly: "Electric Connection tight" },
      { daily: "", weekly: "", monthly: "" },
      { daily: "", weekly: "", monthly: "" },
    ],
  },
  {
    sn: "4",
    machine: "Servo\n(Voltage Stabilizer)",
    rows: [
      { daily: "Cleaning", weekly: "Electric Connection Check", monthly: "Electric Motor Service" },
      { daily: "", weekly: "", monthly: "" },
    ],
  },
  {
    sn: "5",
    machine: "Scrubber",
    rows: [
      { daily: "Cleaning", weekly: "Electric Connection Check", monthly: "Electric Motor Service" },
      { daily: "PH  Value Check", weekly: "", monthly: "" },
      { daily: "Leakage Check", weekly: "", monthly: "" },
      { daily: "Electric Motor Check", weekly: "", monthly: "" },
    ],
  },
  {
    sn: "6",
    machine: "Inverter",
    rows: [
      { daily: "Cleaning", weekly: "Electric Connection Check", monthly: "Electric Connection Tight" },
      { daily: "", weekly: "", monthly: "" },
      { daily: "", weekly: "", monthly: "" },
    ],
  },
];

function HallmarkingPreventiveMaintenanceUtilityDoc() {
  return (
    <div className="doc-body font-serif text-[11px] text-gray-900" style={{ lineHeight: "1.3" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "none", fontSize: "14px", marginBottom: "16px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
        PREVENTIVE MAINTENANCE PLAN FOR UTILITY EQUIPMENTS
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10.5px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "bold", width: "6%" }}>S.No.</th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "left", fontWeight: "bold", width: "18%" }}>NAME OF MACHINE</th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "center", fontWeight: "bold", width: "26%" }}>Daily</th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "center", fontWeight: "bold", width: "25%" }}>Weekly</th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "center", fontWeight: "bold", width: "25%" }}>Monthly</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ border: "1px solid #333", height: "14px" }} />
            <td style={{ border: "1px solid #333", height: "14px" }} />
            <td style={{ border: "1px solid #333", height: "14px" }} />
            <td style={{ border: "1px solid #333", height: "14px" }} />
            <td style={{ border: "1px solid #333", height: "14px" }} />
          </tr>
          {PREVENTIVE_MAINTENANCE_UTILITY_DATA.map((group) =>
            group.rows.map((r, rIdx) => (
              <tr key={`${group.sn}-${rIdx}`} style={{ height: "22px" }}>
                <td style={{ border: "1px solid #333", padding: "3px 4px", textAlign: "center", verticalAlign: "top" }}>
                  {rIdx === 0 ? group.sn : ""}
                </td>
                <td style={{ border: "1px solid #333", padding: "3px 6px", verticalAlign: "top", whiteSpace: "pre-line" }}>
                  {rIdx === 0 ? group.machine : ""}
                </td>
                <td style={{ border: "1px solid #333", padding: "3px 6px", verticalAlign: "top" }}>{r.daily}</td>
                <td style={{ border: "1px solid #333", padding: "3px 6px", verticalAlign: "top" }}>{r.weekly}</td>
                <td style={{ border: "1px solid #333", padding: "3px 6px", verticalAlign: "top" }}>{r.monthly}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingPreventiveMaintenanceRecordDoc({ fields }) {
  const f = fields;
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const sections = [
    { title: "Daily", count: 6 },
    { title: "Weekly", count: 6 },
    { title: "Monthly", count: 4 },
  ];

  return (
    <div className="doc-body font-serif text-[10px] text-gray-900" style={{ lineHeight: "1.25" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "none", fontSize: "14px", marginBottom: "14px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
        PREVENTIVE MAINTENANCE RECORD
      </h2>

      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "11px", marginBottom: "2px" }}>
        <span>Name of Utility: {f.utilityName ? <span className="doc-field">{f.utilityName}</span> : ""}</span>
        <span style={{ paddingRight: "140px" }}>Month &amp; Year {f.monthYear ? <span className="doc-field">{f.monthYear}</span> : ""}</span>
      </div>

      <div style={{ border: "1.5px solid #333", height: "24px", marginBottom: "0" }} />

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "9px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "left", fontWeight: "bold", width: "14%", overflow: "hidden" }}>
              MAINTENANCE
            </th>
            {days.map(d => (
              <th key={d} style={{ border: "1px solid #333", padding: "4px 1px", textAlign: "center", fontWeight: "bold", width: "2.77%" }}>
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sections.map(sec =>
            Array.from({ length: sec.count }).map((_, idx) => (
              <tr key={`${sec.title}-${idx}`} style={{ height: "22px" }}>
                <td style={{ border: "1px solid #333", padding: "2px 4px", fontWeight: idx === 0 ? "bold" : "normal", fontSize: "10.5px" }}>
                  {idx === 0 ? sec.title : ""}
                </td>
                {days.map(d => (
                  <td key={d} style={{ border: "1px solid #333", padding: "2px" }} />
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function SvgFlowBox({ x, y, w = 116, h = 48, lines }) {
  const lineHeight = 11.5;
  const totalTextHeight = lines.length * lineHeight;
  const startY = y + (h - totalTextHeight) / 2 + 9;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="1" fill="#4f81bd" />
      {lines.map((line, idx) => (
        <text
          key={idx}
          x={x + w / 2}
          y={startY + idx * lineHeight}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="9.2"
          fontWeight="600"
          fontFamily="Calibri, Arial, sans-serif"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function HallmarkingProcessFlowChartDoc() {
  const stroke = "#4f81bd";
  return (
    <div className="doc-body font-serif" style={{ WebkitPrintColorAdjust: "exact", printColorAdjust: "exact", pageBreakInside: "avoid", breakInside: "avoid" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "none", fontSize: "15px", marginBottom: "6px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        PROCESS FLOW CHART
      </h2>
      <svg viewBox="0 0 670 885" style={{ width: "100%", maxWidth: "505px", maxHeight: "178mm", height: "auto", display: "block", margin: "0 auto" }}>
        {/* Top Connectors */}
        <line x1="340" y1="62" x2="340" y2="84" stroke={stroke} strokeWidth="3" />
        <line x1="340" y1="134" x2="340" y2="148" stroke={stroke} strokeWidth="3" />
        <line x1="150" y1="148" x2="530" y2="148" stroke={stroke} strokeWidth="3" />
        <line x1="150" y1="148" x2="150" y2="162" stroke={stroke} strokeWidth="3" />
        <line x1="340" y1="148" x2="340" y2="162" stroke={stroke} strokeWidth="3" />
        <line x1="530" y1="148" x2="530" y2="162" stroke={stroke} strokeWidth="3" />

        {/* Top Boxes */}
        <SvgFlowBox
          x={275} y={10} w={130} h={52}
          lines={["Lot of Jewellery offered", "by BIS certified", "Jeweller/Jewellery from", "customer"]}
        />
        <SvgFlowBox
          x={275} y={84} w={130} h={50}
          lines={["100% check of each", "article of lot (for declared", "fineness) by XRF"]}
        />

        {/* Branch 1 Connectors */}
        <polyline points="104,212 104,718 126,718" fill="none" stroke={stroke} strokeWidth="3" />
        <line x1="104" y1="260" x2="126" y2="260" stroke={stroke} strokeWidth="3" />
        <polyline points="140,284 140,428 162,428" fill="none" stroke={stroke} strokeWidth="3" />
        <line x1="140" y1="332" x2="162" y2="332" stroke={stroke} strokeWidth="3" />
        <polyline points="176,452 176,498 196,498" fill="none" stroke={stroke} strokeWidth="3" />
        <polyline points="210,522 210,568 230,568" fill="none" stroke={stroke} strokeWidth="3" />
        <polyline points="244,592 244,638 264,638" fill="none" stroke={stroke} strokeWidth="3" />
        <polyline points="140,742 140,786 162,786" fill="none" stroke={stroke} strokeWidth="3" />
        <polyline points="176,810 176,853 196,853" fill="none" stroke={stroke} strokeWidth="3" />

        {/* Branch 1 Boxes */}
        <SvgFlowBox
          x={88} y={162} w={124} h={50}
          lines={["Finess of Lot is same as", "declared by Jeweler", "(1)"]}
        />
        <SvgFlowBox x={126} y={236} w={116} h={48} lines={["Uniform Lot (4)"]} />
        <SvgFlowBox
          x={162} y={308} w={116} h={48}
          lines={["For assay sampling by", "Scrapping /cutting/drilling", "of 10%"]}
        />
        <SvgFlowBox x={162} y={404} w={116} h={48} lines={["For Melting"]} />
        <SvgFlowBox x={196} y={474} w={116} h={48} lines={["Button made of", "composite sample"]} />
        <SvgFlowBox
          x={230} y={544} w={116} h={48}
          lines={["Draw 200-250 mg of", "sample as per IS 1417 :", "2016"]}
        />
        <SvgFlowBox
          x={264} y={614} w={116} h={48}
          lines={["Carryout assaying as per", "IS 1418 : 2009"]}
        />
        <SvgFlowBox x={126} y={694} w={116} h={48} lines={["Non \u2013 uniform lot"]} />
        <SvgFlowBox x={162} y={762} w={116} h={48} lines={["Make sub-lots of similar", "articles"]} />
        <SvgFlowBox x={196} y={830} w={116} h={46} lines={["Proceed as (4)"]} />

        {/* Branch 2 Connectors */}
        <polyline points="294,212 294,260 316,260" fill="none" stroke={stroke} strokeWidth="3" />
        <polyline points="330,284 330,498 352,498" fill="none" stroke={stroke} strokeWidth="3" />
        <line x1="330" y1="332" x2="352" y2="332" stroke={stroke} strokeWidth="3" />
        <polyline points="366,356 366,404 386,404" fill="none" stroke={stroke} strokeWidth="3" />
        <polyline points="366,522 366,568 386,568" fill="none" stroke={stroke} strokeWidth="3" />

        {/* Branch 2 Boxes */}
        <SvgFlowBox
          x={278} y={162} w={124} h={50}
          lines={["Finess of lot is different", "than that declared by", "Jeweler", "(2)"]}
        />
        <SvgFlowBox x={316} y={236} w={116} h={48} lines={["Refer back to jeweller"]} />
        <SvgFlowBox x={352} y={308} w={116} h={48} lines={["Accepted by jeweller"]} />
        <SvgFlowBox x={386} y={380} w={116} h={48} lines={["Proceed as (1)"]} />
        <SvgFlowBox x={352} y={474} w={116} h={48} lines={["Not accepted by jeweller"]} />
        <SvgFlowBox x={386} y={544} w={116} h={48} lines={["Return jewellery"]} />

        {/* Branch 3 Connectors */}
        <polyline points="484,212 484,260 506,260" fill="none" stroke={stroke} strokeWidth="3" />
        <polyline points="520,284 520,332 542,332" fill="none" stroke={stroke} strokeWidth="3" />

        {/* Branch 3 Boxes */}
        <SvgFlowBox
          x={468} y={162} w={124} h={50}
          lines={["Fineness of lot is different", "and articles of lot are", "different", "(3)"]}
        />
        <SvgFlowBox x={506} y={236} w={116} h={48} lines={["Refer back to jeweller"]} />
        <SvgFlowBox x={542} y={308} w={116} h={48} lines={["Return Jewellery"]} />
      </svg>
    </div>
  );
}

function HallmarkingProficiencyInterLabTestDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 20;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-serif text-[11px] text-gray-900" style={{ lineHeight: "1.3" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "14px", letterSpacing: "0.02em", textTransform: "none" }}>
        Proficiency &amp; Inter Lab Test
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "6%" }}>S.No.</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "9%" }}>Date</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "17%" }}>Name of lab<br />Sending the Sample</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "10%" }}>Wt. of<br />Sample</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "13%" }}>HMC<br />Report/Result</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "21%" }}>Feedback from originating<br />Lab</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "13%" }}>Action taken, if<br />any</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "11%" }}>Remarks</th>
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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingPurchaseIndentDoc({ fields }) {
  const f = fields;
  return (
    <div className="doc-body font-serif text-[12.5px] text-gray-900" style={{ lineHeight: "1.5" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "18px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        PURCHASE INDENT
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 18px", marginBottom: "22px", fontSize: "12px" }}>
        <div>Indent No: {f.indentNo ? <span className="doc-field">{f.indentNo}</span> : ".........................."}</div>
        <div>Indent Date: {f.indentDate ? <span className="doc-field">{f.indentDate}</span> : ".............................."}</div>
        <div>Name of Indentor: {f.indentorName ? <span className="doc-field">{f.indentorName}</span> : ".................."}</div>
        <div>Required date of delivery: {f.deliveryDate ? <span className="doc-field">{f.deliveryDate}</span> : "................"}</div>
        <div>Designation: {f.designation ? <span className="doc-field">{f.designation}</span> : "........................"}</div>
        <div>Consumable: {f.consumable ? <span className="doc-field">{f.consumable}</span> : "............................."}</div>
        <div style={{ gridColumn: "span 2" }}>Non consumable: {f.nonConsumable ? <span className="doc-field">{f.nonConsumable}</span> : "........................."}</div>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11.5px", marginBottom: "24px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "8%" }}>Sl.<br />No.</th>
            <th style={{ border: "1px solid #333", padding: "6px 6px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "36%" }}>Details of Items With<br />Specifications</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "12%" }}>Qty<br />Reqd.</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "13%" }}>Qty. in<br />Stock</th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "15%" }}>Estimated<br />Unit Price<br /><span style={{ fontWeight: "normal" }}>(Approx)</span></th>
            <th style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "16%" }}>Estimated<br />Total Cost<br /><span style={{ fontWeight: "normal" }}>(Approx)</span></th>
          </tr>
        </thead>
        <tbody>
          <tr style={{ height: "200px" }}>
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
          </tr>
        </tbody>
      </table>

      <div style={{ marginBottom: "20px" }}>
        <p style={{ marginBottom: "18px", fontSize: "12px" }}>JUSTIFICATION FOR PROCUREMENT OF THE ABOVE ITEMS.</p>
        <div style={{ borderBottom: "1px solid #333", marginBottom: "18px", width: "75%" }} />
        <div style={{ borderBottom: "1px solid #333", width: "75%" }} />
      </div>

      <div style={{ marginBottom: "56px" }}>
        <p style={{ fontWeight: "bold", fontSize: "12px", marginBottom: "8px" }}>Suggested name of the firm:</p>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", tableLayout: "fixed" }}>
          <tbody>
            <tr style={{ height: "48px" }}>
              <td style={{ border: "1px solid #333", padding: "6px 8px", verticalAlign: "top", fontWeight: "bold" }}>M/s</td>
              <td style={{ border: "1px solid #333", padding: "6px 8px", verticalAlign: "top", fontWeight: "bold" }}>M/s</td>
              <td style={{ border: "1px solid #333", padding: "6px 8px", verticalAlign: "top", fontWeight: "bold" }}>M/s</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12.5px", padding: "0 12px" }}>
        <div>
          <div>(Assay Master)</div>
          <div style={{ fontWeight: "bold" }}>Signature</div>
        </div>
        <div>
          <div>(Q.Mgr/CEO)</div>
          <div style={{ fontWeight: "bold", textAlign: "center" }}>Signature</div>
        </div>
      </div>
    </div>
  );
}

function HallmarkingPurchaseOrderDoc({ fields }) {
  const f = fields;
  const rows = Array.from({ length: 10 });
  const terms = ["Excise", "GST", "Validity", "Delivery Period", "Payment Terms", "Remarks"];

  return (
    <div className="doc-body font-serif text-[12px] text-gray-900" style={{ lineHeight: "1.45" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "18px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        PURCHASE ORDER
      </h2>

      <div style={{ marginBottom: "10px", fontSize: "12px", lineHeight: "1.7" }}>
        <div>P.O NO. &nbsp;&nbsp; {f.poNo ? <span className="doc-field">{f.poNo}</span> : "...................."}</div>
        <div>DATE : &nbsp;&nbsp;&nbsp; {f.date ? <span className="doc-field">{f.date}</span> : "...................."}</div>
      </div>

      <div style={{ paddingLeft: "48px", marginBottom: "10px", fontSize: "12px", lineHeight: "1.7" }}>
        <div>VENDOR :- {f.vendor ? <span className="doc-field">{f.vendor}</span> : "......................................................"}</div>
        <div style={{ paddingLeft: "66px" }}>......................................................</div>
        <div style={{ paddingLeft: "66px" }}>......................................................</div>
      </div>

      <div style={{ marginBottom: "10px", fontSize: "12px", lineHeight: "1.5" }}>
        <div>Dear Sir</div>
        <div>Please arrange to supply the following items :---</div>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11.5px", marginBottom: "14px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "600", width: "9%" }}>S.No.</th>
            <th style={{ border: "1px solid #333", padding: "5px 6px", textAlign: "center", fontWeight: "600", width: "38%" }}>Name particulars with specification</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "600", width: "13%" }}>Quantity</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "600", width: "12%" }}>Price</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "600", width: "28%" }}>Date of Delivery</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, i) => (
            <tr key={i} style={{ height: "20px" }}>
              <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", borderBottom: i === rows.length - 1 ? "1px solid #333" : "none" }} />
              <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", borderBottom: i === rows.length - 1 ? "1px solid #333" : "none" }} />
              <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", borderBottom: i === rows.length - 1 ? "1px solid #333" : "none" }} />
              <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", borderBottom: i === rows.length - 1 ? "1px solid #333" : "none" }} />
              <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", borderBottom: i === rows.length - 1 ? "1px solid #333" : "none" }} />
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginBottom: "22px", fontSize: "12px" }}>
        <div style={{ marginBottom: "6px" }}>Terms &nbsp;:--</div>
        <div style={{ paddingLeft: "48px", lineHeight: "1.9" }}>
          {terms.map(t => (
            <div key={t} style={{ display: "grid", gridTemplateColumns: "140px 1fr" }}>
              <span>{t}</span>
              <span>...........................................</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ fontWeight: "bold", fontSize: "12px", lineHeight: "1.6" }}>
        <div>Thanking You,</div>
        <div style={{ marginBottom: "20px" }}>Yours sincerely</div>
        <div style={{ marginBottom: "28px" }}>
          For {f.centreName ? <span className="doc-field">{f.centreName}</span> : "___________________________"}
        </div>
        <div>(Authorized Signatory)</div>
      </div>
    </div>
  );
}

const QC_PLAN_ROWS = [
  {
    label: "Repeat/Replicate Test (Once in 3 month)",
    marks: [false, false, true, false, false, true, false, false, true, false, false, true],
  },
  {
    label: "Repeatability & Reproducibility of Balance (Once in a month)",
    marks: Array(12).fill(true),
  },
  {
    label: "Proficiency / Inter Lab Comparison (Once a year)",
    marks: [false, false, false, false, true, false, false, false, false, false, false, false],
  },
  {
    label: "Use of standard Reference material for XRF (Once in 3 months)",
    marks: [false, true, false, false, true, false, false, true, false, false, true, false],
  },
  {
    label: "Vigilance on lazer marking",
    marks: Array(12).fill(true),
  },
];

function HallmarkingQcPlanDoc({ fields }) {
  const f = fields;
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

  return (
    <div className="doc-body font-sans text-[11px] text-gray-900" style={{ lineHeight: "1.35" }}>
      {/* Top Format Metadata Box */}
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10.5px", marginBottom: "22px", tableLayout: "fixed" }}>
        <tbody>
          <tr style={{ height: "34px" }}>
            <td colSpan={3} style={{ border: "1px solid #333", padding: "4px 6px" }} />
            <td colSpan={2} style={{ border: "1px solid #333", padding: "4px 8px", verticalAlign: "top" }}>
              FORMAT NO: {f.formatNo ? <span className="doc-field">{f.formatNo}</span> : "F-1.0"}
            </td>
          </tr>
          <tr>
            <td colSpan={3} style={{ border: "1px solid #333", padding: "4px 6px", textAlign: "center" }}>
              FORMAT
            </td>
            <td colSpan={2} style={{ border: "1px solid #333", padding: "4px 8px" }}>
              Page 1 of 1
            </td>
          </tr>
          <tr>
            <td colSpan={3} style={{ border: "1px solid #333", padding: "4px 6px", textAlign: "center" }}>
              QC PLAN
            </td>
            <td style={{ border: "1px solid #333", padding: "4px 8px", width: "16%" }}>
              Issue No.{f.issueNo ? <> <span className="doc-field">{f.issueNo}</span></> : ""}
            </td>
            <td style={{ border: "1px solid #333", padding: "4px 8px", width: "16%" }}>
              Revision No.0
            </td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #333", padding: "4px 6px", width: "16%", verticalAlign: "top" }}>
              Prepared by: Q. Mgr.
            </td>
            <td style={{ border: "1px solid #333", padding: "4px 6px", width: "30%", verticalAlign: "top" }}>
              Approved by: Prop. &amp; C.E.O.
            </td>
            <td style={{ border: "1px solid #333", padding: "4px 6px", width: "22%", verticalAlign: "top" }}>
              Issued by: Q. Mgr
            </td>
            <td colSpan={2} style={{ border: "1px solid #333", padding: "4px 8px", verticalAlign: "top" }}>
              Issue date:{f.issueDate ? <> <span className="doc-field">{f.issueDate}</span></> : ""}
            </td>
          </tr>
        </tbody>
      </table>

      <h2 style={{ textAlign: "center", fontWeight: "normal", textDecoration: "underline", fontSize: "16px", marginBottom: "16px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
        QC PLAN
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10.5px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{
              border: "1px solid #333",
              padding: "4px 6px",
              width: "18%",
              height: "48px",
              position: "relative",
              fontWeight: "normal",
              background: "linear-gradient(to top right, transparent calc(50% - 0.7px), #333, transparent calc(50% + 0.7px))",
            }}>
              <div style={{ textAlign: "right", fontSize: "10px", lineHeight: "1.1" }}>MONTH</div>
              <div style={{ textAlign: "left", fontSize: "10px", marginTop: "14px", lineHeight: "1.1" }}>Q.C. CHECK</div>
            </th>
            {months.map(m => (
              <th key={m} style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", fontSize: "10px" }}>
                {m}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {QC_PLAN_ROWS.map((row, idx) => (
            <tr key={idx}>
              <td style={{ border: "1px solid #333", padding: "5px 6px", textAlign: "center", verticalAlign: "middle", fontSize: "10.5px" }}>
                {row.label}
              </td>
              {row.marks.map((hasX, mIdx) => (
                <td key={mIdx} style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top" }}>
                  {hasX ? "X" : ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LetterheadHeader({ config }) {
  if (!config) return null;
  const hasBorder = !!(
    config.companyName ||
    config.address ||
    config.gstNo ||
    config.landline ||
    config.contactNo ||
    (config.extraLines || []).some(l => l.value?.trim())
  );

  return (
    <div style={{
      visibility: config.includeText ? "visible" : "hidden",
      minHeight: config.includeText ? "auto" : "120px",
      marginBottom: "20px",
      fontFamily: "sans-serif",
      fontSize: "13px",
      fontWeight: "normal",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ textAlign: "right", flex: 1 }}>
          {config.companyName && (
            <div style={{ color: "#1e3a8a", fontWeight: "bold", fontSize: "18px", marginBottom: "4px", textTransform: "uppercase" }}>
              {config.companyName}
            </div>
          )}
          {config.address && (
            <div>
              {(config.addressLabel ?? "Office").trim() && (
                <strong>{(config.addressLabel ?? "Office").trim()}:</strong>
              )}{" "}
              {config.address}
            </div>
          )}
          {(config.extraLines || []).filter(l => l.value?.trim()).map((line, i) => (
            <div key={i}>
              {line.label?.trim() && <strong>{line.label.trim()}:</strong>}{" "}
              {line.value}
            </div>
          ))}
          {config.gstNo && (
            <div>
              {(config.gstLabel ?? "GST No").trim() && (
                <strong>{(config.gstLabel ?? "GST No").trim()}:</strong>
              )}{" "}
              {config.gstNo}
            </div>
          )}
          {config.landline && (
            <div>
              {(config.landlineLabel ?? "Landline").trim() && (
                <strong>{(config.landlineLabel ?? "Landline").trim()}:</strong>
              )}{" "}
              {config.landline}
            </div>
          )}
          {config.contactNo && (
            <div>
              {(config.contactLabel ?? "Contact no").trim() && (
                <strong>{(config.contactLabel ?? "Contact no").trim()}:</strong>
              )}{" "}
              {config.contactNo}
            </div>
          )}
        </div>
      </div>
      <div style={{ borderBottom: hasBorder ? "2px solid #1e3a8a" : "none", marginTop: "10px" }} />
    </div>
  );
}

function HallmarkingReceiptVoucherDoc({ fields, letterheadConfig }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 10;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-serif text-[11px] text-gray-900" style={{ lineHeight: "1.45" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "16px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
        RECEIPT VOUCHER
      </h2>

      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "11.5px" }}>
        <div>
          <strong>Receipt No.</strong> {f.receiptNo ? <span className="doc-field">{f.receiptNo}</span> : "___________________________"}
        </div>
        <div>
          <strong>Date</strong> {f.date ? <span className="doc-field">{f.date}</span> : "___________________"}
        </div>
      </div>

      <div style={{ marginBottom: "8px", fontSize: "11.5px" }}>
        <strong>Time</strong> {f.time ? <span className="doc-field">{f.time}</span> : "____________________"}
      </div>

      <div style={{ marginBottom: "12px", fontSize: "11.5px" }}>
        <strong>Received from M/s</strong> {f.receivedFrom ? <span className="doc-field">{f.receivedFrom}</span> : "______________________________________________________________"}
      </div>

      <div style={{ display: "flex", gap: "60px", alignItems: "center", marginBottom: "12px", fontSize: "11.5px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ display: "inline-block", width: "16px", height: "16px", border: "1px solid #333" }} />
          <span>Assaying</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ display: "inline-block", width: "16px", height: "16px", border: "1px solid #333" }} />
          <span>Assaying &amp; Hallmarking</span>
        </div>
      </div>

      <p style={{ fontSize: "10.5px", marginBottom: "14px", lineHeight: "1.5" }}>
        The following articles as detailed below for Assaying &amp; Hallmarking / Assaying . If for Assaying &amp; Hallmarking BIS License No. of the licensee is{" "}
        {f.bisLicenseNo ? <span className="doc-field">{f.bisLicenseNo}</span> : "__________________________________"}
      </p>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10px", marginBottom: "18px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "7%" }}>S.No.</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "22%" }}>Description (Item)</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "12%" }}>Quantity<br />(Pieces)</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "18%" }}>Declared Weight<br />By Customer<br />(GMS)</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "14%" }}>Weight of<br />SHC<br />(GMS)</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "13%" }}>Declared<br />Purity</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "14%" }}>Remarks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, i) => (
            <tr key={i} style={{ height: "20px" }}>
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

      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "22px", fontSize: "11px" }}>
        <span>Mode of Delivery &amp; Date ________________________</span>
        <span>Delivery Time ________________________</span>
      </div>

      <div style={{ marginBottom: "38px", fontSize: "9px", lineHeight: "1.45" }}>
        <div style={{ fontWeight: "bold", textDecoration: "underline", fontSize: "10px", marginBottom: "4px" }}>TERMS &amp; CONDITIONS:</div>
        <ol style={{ margin: 0, paddingLeft: "18px" }}>
          <li>Cadmium/ free solder &amp; solder fineness same as that of jewellery items.</li>
          <li>Delivery strictly against cheque/ Cash.</li>
          <li>Delivery of jewellery articles within 48 hours of working days, but we shall not be responsible for unavoidable circumstances such as electrical failure, technical problems &amp; others.</li>
          <li>We shall not be responsible for any complaints after taking delivery of ornaments.</li>
          <li>As you are aware that sometimes there are water contents or chemicals present in jewellery articles as a result there can be variation in the weight at time of delivery due to evaporation.</li>
          <li>You are required to take delivery within a week after the completion of job, thereafter we shall not be responsible for any loss or damage.</li>
        </ol>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "11.5px" }}>
        <span>Customer Signature</span>
        <span>Authorized Signatory</span>
      </div>

      {/* Page 2: Invoice Cum Delivery Challan */}
      <div className="page-break-section" style={{ pageBreakBefore: "always", breakBefore: "page", marginTop: "48px", paddingTop: "24px", borderTop: "1px dashed #cbd5e1" }}>
        <div className="screen-only-letterhead">
          <LetterheadHeader config={letterheadConfig} />
        </div>
        <HallmarkingInvoiceCumDeliveryChallanDoc fields={fields} />
      </div>
    </div>
  );
}

function HallmarkingInvoiceCumDeliveryChallanDoc({ fields }) {
  const f = fields;
  return (
    <div className="doc-body font-serif text-[11px] text-gray-900" style={{ lineHeight: "1.4" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "14px", marginBottom: "14px", letterSpacing: "0.02em", textTransform: "none" }}>
        Invoice Cum Delivery Challan
      </h2>

      {/* Main Bordered Container */}
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10.5px", tableLayout: "fixed", marginBottom: "12px" }}>
        <tbody>
          {/* Top Info Split */}
          <tr>
            <td colSpan={4} style={{ border: "1px solid #333", padding: "6px 8px", verticalAlign: "top", width: "50%" }}>
              <div style={{ fontWeight: "bold", marginBottom: "4px" }}>M/S :</div>
              {f.customerMs && <div className="doc-field">{f.customerMs}</div>}
            </td>
            <td colSpan={5} style={{ border: "1px solid #333", padding: "6px 8px", verticalAlign: "top", width: "50%", fontWeight: "bold", lineHeight: "1.9" }}>
              <div>Invoice No. &nbsp;: {f.invoiceNo ? <span className="doc-field">{f.invoiceNo}</span> : ""}</div>
              <div>Date &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {f.date ? <span className="doc-field">{f.date}</span> : ""}</div>
              <div>Time &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {f.time ? <span className="doc-field">{f.time}</span> : ""}</div>
              <div>Receipt no. &nbsp;: {f.receiptNo ? <span className="doc-field">{f.receiptNo}</span> : ""}</div>
              <div>Receipt date : {f.receiptDate ? <span className="doc-field">{f.receiptDate}</span> : ""}</div>
            </td>
          </tr>

          {/* Table Header */}
          <tr>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "7%" }}>S.No.</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "22%" }}>Description (Item)</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "12%" }}>Qty H/M<br />&amp; Purity</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "10%" }}>Qty Not<br />H/M</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "10%" }}>Qty<br />Melted</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "10%" }}>Qty<br />Reject</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "11%" }}>Rate</th>
            <th colSpan={2} style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "18%" }}>Amount</th>
          </tr>

          {/* Tall Open Body */}
          <tr style={{ height: "230px" }}>
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333", width: "11%" }} />
            <td style={{ border: "1px solid #333", width: "7%" }} />
          </tr>

          {/* Summary Rows */}
          <tr>
            <td colSpan={4} rowSpan={4} style={{ border: "1px solid #333", padding: "6px 8px", verticalAlign: "top", fontWeight: "bold", lineHeight: "2.2" }}>
              <div>Weight of articles Returned :</div>
              <div>Weight of residue sample and cornet :</div>
              <div>Weight of Wastage:</div>
              <div>Total Weight Returned :</div>
            </td>
            <td colSpan={3} style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", padding: "4px 6px", fontWeight: "bold" }}>
              Sub Total
            </td>
            <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333" }} />
            <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333" }} />
          </tr>
          <tr>
            <td colSpan={3} style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", padding: "4px 6px", fontWeight: "bold" }}>
              Incidental Charges
            </td>
            <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333" }} />
            <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333" }} />
          </tr>
          <tr>
            <td colSpan={3} style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", padding: "4px 6px", fontWeight: "bold" }}>
              GST
            </td>
            <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333" }} />
            <td style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333" }} />
          </tr>
          <tr>
            <td colSpan={3} style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", borderBottom: "1px solid #333", padding: "6px 6px", fontWeight: "bold" }}>
              Grand Total
            </td>
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
          </tr>
        </tbody>
      </table>

      {/* Bottom Signature Box */}
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px", tableLayout: "fixed" }}>
        <tbody>
          <tr>
            <td style={{ border: "1px solid #333", padding: "6px 8px", width: "50%", verticalAlign: "top" }}>
              <div style={{ fontWeight: "bold", marginBottom: "38px" }}>
                Received the precious metal/jewellery in satisfactory condition.
              </div>
              <div style={{ fontWeight: "bold" }}>CUSTOMER SIGNATURE</div>
            </td>
            <td style={{ border: "1px solid #333", padding: "6px 8px", width: "50%", verticalAlign: "bottom", textAlign: "right" }}>
              <div style={{ fontWeight: "bold", textDecoration: "underline", marginBottom: "10px" }}>
                Authorised Signatory
              </div>
              <div style={{ fontSize: "10.5px" }}>
                {f.centreName ? <span className="doc-field">{f.centreName}</span> : "_________________________"}
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingRecordsOfSampleJewelleryDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 20;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-sans text-[10px] text-gray-900" style={{ lineHeight: "1.25" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "none", fontSize: "13px", marginBottom: "14px", letterSpacing: "0.02em", textTransform: "uppercase" }}>
        RECORDS OF SAMPLE/JEWELLERY
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "9.5px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th colSpan={4} style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "bold", fontSize: "11px" }}>Receiving</th>
            <th colSpan={3} style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "bold", fontSize: "11px" }}>Sampling</th>
            <th colSpan={2} style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "bold", fontSize: "11px" }}>Assay</th>
            <th colSpan={3} style={{ border: "1px solid #333", padding: "6px 4px", textAlign: "center", fontWeight: "bold", fontSize: "11px" }}>Marking &amp; Delivery</th>
          </tr>
          <tr>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "15%" }}>Name of customer</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "6%" }}>No. of<br />Pcs.</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "7%" }}>Receipt<br />No.</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "10%" }}>Weight<br />of<br />jewellery</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "7%" }}>Date</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "9%" }}>Weight<br />of<br />scraping</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "11%" }}>Weight of<br />jewellery<br />after scrap</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "9%" }}>Weight of<br />cornet</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "7%" }}>Date</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "7%" }}>Date</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "6%" }}>No of<br />Pcs.</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "6%" }}>Invoice No.</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, i) => (
            <tr key={i} style={{ height: "26px" }}>
              {Array.from({ length: 12 }).map((__, c) => (
                <td key={c} style={{ border: "1px solid #333", padding: "3px" }} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingReceiptCollectionVoucherDoc({ fields }) {
  const f = fields;
  return (
    <div className="doc-body font-sans text-[11px] text-gray-900" style={{ lineHeight: "1.4" }}>
      <div style={{ border: "1px solid #333", textAlign: "center", fontWeight: "bold", fontSize: "13px", padding: "4px", marginBottom: "10px", textTransform: "uppercase" }}>
        RECEIPT/COLLECTION VOUCHER
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10.5px", tableLayout: "fixed" }}>
        <tbody>
          <tr>
            <td colSpan={10} style={{ border: "1px solid #333", padding: "6px 8px", lineHeight: "1.65" }}>
              <div>Lot No. : {f.lotNo ? <span className="doc-field">{f.lotNo}</span> : ""}</div>
              <div style={{ marginBottom: "10px" }}>Received from M/s. {f.receivedFrom ? <span className="doc-field">{f.receivedFrom}</span> : ""}</div>
              <div>The following Articles, as detailed below for Hallmarking/ Assaying</div>
              <div>BIS Licence No. (for hallmarking) {f.bisLicenseNo ? <span className="doc-field">{f.bisLicenseNo}</span> : ""}</div>
            </td>
          </tr>

          <tr>
            <th rowSpan={2} style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", fontWeight: "normal", width: "6%" }}>S. No.</th>
            <th rowSpan={2} style={{ border: "1px solid #333", padding: "4px 4px", textAlign: "center", fontWeight: "normal", width: "17%" }}>Description</th>
            <th colSpan={3} style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", fontWeight: "normal", width: "18%" }}>QTY</th>
            <th colSpan={2} style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", fontWeight: "normal", width: "18%" }}>Weight<br />customer</th>
            <th rowSpan={2} style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", fontWeight: "normal", width: "11%" }}>Weight<br />SHC<br />Gross</th>
            <th rowSpan={2} style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", fontWeight: "normal", width: "12%" }}>Declared<br />Purity</th>
            <th rowSpan={2} style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", fontWeight: "normal", width: "18%" }}>Remarks</th>
          </tr>
          <tr>
            <th style={{ border: "1px solid #333", padding: "3px 2px", textAlign: "center", fontWeight: "normal", width: "6%" }}>&lt;20g</th>
            <th style={{ border: "1px solid #333", padding: "3px 2px", textAlign: "center", fontWeight: "normal", width: "6%" }}>&gt;20g</th>
            <th style={{ border: "1px solid #333", padding: "3px 2px", textAlign: "center", fontWeight: "normal", width: "6%" }}>Total</th>
            <th style={{ border: "1px solid #333", padding: "3px 2px", textAlign: "center", fontWeight: "normal", width: "9%" }}>Gross</th>
            <th style={{ border: "1px solid #333", padding: "3px 2px", textAlign: "center", fontWeight: "normal", width: "9%" }}>Net</th>
          </tr>

          <tr style={{ height: "280px" }}>
            {Array.from({ length: 10 }).map((_, i) => (
              <td key={i} style={{ border: "1px solid #333" }} />
            ))}
          </tr>
        </tbody>
      </table>

      <div style={{ marginTop: "10px", fontSize: "10.5px", lineHeight: "1.65", marginBottom: "38px" }}>
        <div>Your D.C. No. : {f.dcNo ? <span className="doc-field">{f.dcNo}</span> : ""}</div>
        <div>Receipt No : {f.receiptNo ? <span className="doc-field">{f.receiptNo}</span> : ""}</div>
        <div>I/WE accept and are bound by all the terms and conditions printed overleaf/attached.</div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: "10.5px" }}>
        <div>CUSTOMER&apos;S SIGNATURE</div>
        <div>Subject to {f.jurisdiction ? <span className="doc-field">{f.jurisdiction}</span> : "________"} Jurisdiction</div>
        <div style={{ textAlign: "right" }}>
          <div>Authorized Signatory</div>
          <div>{f.centreName ? <span className="doc-field">{f.centreName}</span> : "_______________________"}</div>
        </div>
      </div>
    </div>
  );
}

function HallmarkingChallanDebitMemoDoc({ fields }) {
  const f = fields;
  return (
    <div className="doc-body font-sans text-[11px] text-gray-900" style={{ lineHeight: "1.4" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "none", fontSize: "14px", marginBottom: "14px", letterSpacing: "0.02em", textTransform: "uppercase" }}>
        INVOICE CUM DELIVERY CHALLAN
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10.5px", tableLayout: "fixed" }}>
        <tbody>
          <tr>
            <td colSpan={3} style={{ border: "1px solid #333", padding: "6px 8px", verticalAlign: "top", width: "44%" }}>
              <div>M/s.:</div>
              {f.customerMs && <div className="doc-field" style={{ marginTop: "4px" }}>{f.customerMs}</div>}
            </td>
            <td colSpan={5} style={{ border: "1px solid #333", padding: "6px 8px", verticalAlign: "top", width: "56%", lineHeight: "1.7" }}>
              <div>Debit Memo : {f.debitMemo ? <span className="doc-field">{f.debitMemo}</span> : ""}</div>
              <div>Your D.C No. : {f.dcNo ? <span className="doc-field">{f.dcNo}</span> : ""}</div>
              <div>D.C. Date : {f.dcDate ? <span className="doc-field">{f.dcDate}</span> : ""}</div>
              <div>Invoice No. {f.invoiceNo ? <span className="doc-field">{f.invoiceNo}</span> : ""}</div>
              <div>Date : {f.date ? <span className="doc-field">{f.date}</span> : ""}</div>
            </td>
          </tr>

          <tr>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", fontWeight: "normal", width: "7%" }}>S. No.</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "normal", width: "22%" }}>Description</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", fontWeight: "normal", width: "13%" }}>Qty<br />H/M and<br />Purity</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", fontWeight: "normal", width: "10%" }}>Qty<br />Not H/M</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", fontWeight: "normal", width: "10%" }}>Qty<br />Melted</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", fontWeight: "normal", width: "10%" }}>Qty<br />Rejected</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", fontWeight: "normal", width: "10%" }}>Rate</th>
            <th style={{ border: "1px solid #333", padding: "5px 3px", textAlign: "center", fontWeight: "normal", width: "18%" }}>Amount in<br />Rs.</th>
          </tr>

          <tr style={{ height: "240px" }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <td key={i} style={{ border: "1px solid #333" }} />
            ))}
          </tr>

          <tr>
            <td colSpan={4} style={{ border: "1px solid #333", padding: "6px 8px", verticalAlign: "top", lineHeight: "1.7" }}>
              <div>Weight of articles Returned :</div>
              <div>Weight of Residue sample and cornet :</div>
              <div>Total Weight Returned :</div>
            </td>
            <td colSpan={3} style={{ border: "1px solid #333", padding: "6px 8px", verticalAlign: "top", lineHeight: "1.6" }}>
              <div>Sub Total</div>
              <div>Incidental Charges</div>
              <div>Service Tax</div>
              <div>Grand Total :</div>
            </td>
            <td style={{ border: "1px solid #333" }} />
          </tr>

          <tr>
            <td colSpan={4} style={{ border: "1px solid #333", padding: "6px 8px", verticalAlign: "top" }}>
              <div style={{ marginBottom: "28px" }}>Recd. The precious metal/jewellery in satisfactory condition</div>
              <div>CUSTOMERS SIGNATURE</div>
            </td>
            <td colSpan={4} style={{ border: "1px solid #333", padding: "6px 8px", verticalAlign: "bottom" }}>
              <div>Authorised Signatory</div>
              <div>{f.centreName ? <span className="doc-field">{f.centreName}</span> : "_________________________"}</div>
            </td>
          </tr>

          <tr>
            <td colSpan={4} style={{ border: "1px solid #333", padding: "5px 8px" }}>
              By Courier/By Hand
            </td>
            <td colSpan={4} style={{ border: "1px solid #333" }} />
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingSampleEnvelopeTestReportDoc({ fields }) {
  const f = fields;
  return (
    <div className="doc-body font-serif text-[13px] text-gray-900" style={{ lineHeight: "1.6" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "42px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
        SAMPLE ENVELOPE/TEST REPORT
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "36px 24px", fontWeight: "bold", fontSize: "13px", marginBottom: "64px" }}>
        <div>
          1. &nbsp;&nbsp; JOB CARD NO. {f.jobCardNo ? <span className="doc-field">{f.jobCardNo}</span> : "________________"}
        </div>
        <div>
          2. &nbsp;&nbsp;&nbsp;&nbsp; DATE {f.date ? <span className="doc-field">{f.date}</span> : "______________________"}
        </div>

        <div>
          3. &nbsp;&nbsp; DESCRIPTION (ITEMS) {f.description ? <span className="doc-field">{f.description}</span> : "___________"}
        </div>
        <div>
          4. &nbsp;&nbsp;&nbsp;&nbsp; CODE <span style={{ fontSize: "11px" }}>(G/W, Sampling method, Items)</span>{" "}
          {f.code ? <span className="doc-field">{f.code}</span> : "__________"}
        </div>

        <div>
          5. INITIAL WT OF SCRAPING {f.initialWeight ? <span className="doc-field">{f.initialWeight}</span> : "______"}
        </div>
        <div>
          6. FINAL WT. RETURN/CORNET)+BALANCE SAMPLE{" "}
          {f.finalWeight ? <span className="doc-field">{f.finalWeight}</span> : "____________________________"}
        </div>

        <div style={{ gridColumn: "span 2" }}>
          7. &nbsp;&nbsp;&nbsp; FINENESS {f.fineness ? <span className="doc-field">{f.fineness}</span> : "_____________________"}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "42px", paddingRight: "90px", fontWeight: "bold", fontSize: "13px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "42px" }}>
          <div>SIGNATURE OF SAMPLER</div>
          <div>SIGNATURE OF ASSAY MASTER</div>
        </div>
      </div>

      <p style={{ fontWeight: "bold", fontSize: "11px" }}>
        (Sl No 1, 2, 3, 4 &amp; 5 by Sampler, rest by Assay Master)
      </p>
    </div>
  );
}

function HallmarkingSamplingScrappingMethodDoc() {
  return (
    <div className="doc-body font-serif text-[12.5px] text-gray-900" style={{ lineHeight: "1.45" }}>
      <div style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", marginBottom: "18px" }}>
        <div style={{ fontSize: "15px", letterSpacing: "0.02em", textTransform: "uppercase" }}>
          FOR SAMPLING BY SCRAPPING METHOD
        </div>
        <div style={{ fontSize: "14px", marginTop: "2px", textTransform: "uppercase" }}>
          (ANNEXURE E)
        </div>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "8px 6px", textAlign: "center", verticalAlign: "top", fontWeight: "bold", width: "19%" }}>
              Items
            </th>
            <th style={{ border: "1px solid #333", padding: "8px 6px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "20%" }}>
              Lot Size<br />in piece
            </th>
            <th style={{ border: "1px solid #333", padding: "8px 6px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "21%" }}>
              Sampling By<br />Scrapping<br />/Drilling Min %
            </th>
            <th style={{ border: "1px solid #333", padding: "8px 6px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "20%" }}>
              Sampling by<br />Cutting Min
            </th>
            <th style={{ border: "1px solid #333", padding: "8px 6px", textAlign: "left", verticalAlign: "top", fontWeight: "bold", width: "20%" }}>
              Recommended<br />Minimum Assay
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td rowSpan={3} style={{ border: "1px solid #333", padding: "8px 6px", textAlign: "center", verticalAlign: "middle", fontWeight: "bold" }}>
              Jewellery
            </td>
            <td style={{ border: "1px solid #333", padding: "14px 6px", textAlign: "center" }}>1-40</td>
            <td style={{ border: "1px solid #333", padding: "14px 6px", textAlign: "center" }}>10</td>
            <td style={{ border: "1px solid #333", padding: "14px 6px", textAlign: "center" }}>1</td>
            <td style={{ border: "1px solid #333", padding: "14px 6px", textAlign: "center" }}>1</td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #333", padding: "14px 6px", textAlign: "center" }}>41-280</td>
            <td style={{ border: "1px solid #333", padding: "14px 6px", textAlign: "center" }}>10</td>
            <td style={{ border: "1px solid #333", padding: "14px 6px", textAlign: "center" }}>2</td>
            <td style={{ border: "1px solid #333", padding: "14px 6px", textAlign: "center" }}>2</td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #333", padding: "22px 6px", textAlign: "center" }}>281 and above</td>
            <td style={{ border: "1px solid #333", padding: "22px 6px", textAlign: "center" }}>10</td>
            <td style={{ border: "1px solid #333", padding: "22px 6px", textAlign: "center" }}>One additional for<br />every 100 pieces</td>
            <td style={{ border: "1px solid #333", padding: "22px 6px", textAlign: "center" }}>One additional for<br />every 100 pieces</td>
          </tr>
          <tr>
            <td rowSpan={2} style={{ border: "1px solid #333", padding: "8px 6px", textAlign: "center", verticalAlign: "middle", fontWeight: "bold" }}>
              Artefacts
            </td>
            <td style={{ border: "1px solid #333", padding: "22px 6px", textAlign: "center" }}>1-500</td>
            <td style={{ border: "1px solid #333", padding: "22px 6px", textAlign: "center", fontWeight: "bold" }}>..............</td>
            <td style={{ border: "1px solid #333", padding: "22px 6px", textAlign: "center" }}>One Sample for<br />every 100 pieces</td>
            <td style={{ border: "1px solid #333", padding: "22px 6px", textAlign: "center" }}>One for every 100<br />pieces</td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #333", padding: "18px 6px", textAlign: "center" }}>501 and above</td>
            <td style={{ border: "1px solid #333", padding: "18px 6px", textAlign: "center", fontWeight: "bold" }}>..............</td>
            <td style={{ border: "1px solid #333", padding: "18px 6px", textAlign: "center" }}>One additional<br />after 250 pieces</td>
            <td style={{ border: "1px solid #333", padding: "18px 6px", textAlign: "center" }}>One addition after<br />every 250 pieces</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingStockRegisterPreciousMetalDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 20;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-sans text-[10.5px] text-gray-900" style={{ lineHeight: "1.3" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "14px", marginBottom: "18px", letterSpacing: "0.02em", textTransform: "uppercase" }}>
        STOCK REGISTER FORMAT FOR PRECIOUS METAL
      </h2>

      <div style={{ marginBottom: "14px", fontSize: "12px" }}>
        NAME OF THE ITEM : {f.itemName ? <span className="doc-field">{f.itemName}</span> : ".........................................."}
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "8%" }}>DATE</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "12%" }}>OPENING<br />BALANCE</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "12%" }}>RECEIVED</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "11%" }}>TOTAL</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "11%" }}>ISSUED</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "21%" }}>ISSUED TO</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "12%" }}>CLOSING<br />BALANCE</th>
            <th style={{ border: "1px solid #333", padding: "5px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "13%" }}>REMARKS</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, i) => (
            <tr key={i} style={{ height: "24px" }}>
              {Array.from({ length: 8 }).map((__, c) => (
                <td key={c} style={{ border: "1px solid #333", padding: "3px" }} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingCustomerOrderRegisterDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 20;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-sans text-[10px] text-gray-900" style={{ lineHeight: "1.25" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "none", fontSize: "14px", marginBottom: "10px", letterSpacing: "0.02em", textTransform: "uppercase" }}>
        CUSTOMER ORDER REGISTER
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "9px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th colSpan={7} style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "bold", fontSize: "10.5px" }}>
              ORDER DETAILS
            </th>
            <th colSpan={3} style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "center", fontWeight: "bold", fontSize: "10.5px" }}>
              DETAILS OF DESPATCH
            </th>
          </tr>
          <tr>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "5%" }}>S.NO.</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "7%" }}>P.O. NO.</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "15%" }}>PARTY NAME</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "14%" }}>PRODUCT ORDER</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "6%" }}>QTY.</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "9%" }}>DELIVERY<br />DATE</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "10%" }}>EXPECTED<br />DELIVERY<br />DATE</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "9%" }}>DATE OF<br />DESPATCH</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "10%" }}>INVOICE NO.</th>
            <th style={{ border: "1px solid #333", padding: "4px 2px", textAlign: "center", verticalAlign: "top", fontWeight: "normal", width: "15%" }}>REMARKS</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, i) => (
            <tr key={i} style={{ height: "24px" }}>
              {Array.from({ length: 10 }).map((__, c) => (
                <td key={c} style={{ border: "1px solid #333", padding: "3px" }} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingStockRegisterNitricAcidDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 15;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-serif text-[12px] text-gray-900" style={{ lineHeight: "1.4" }}>
      <div style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", marginBottom: "22px" }}>
        <div style={{ fontSize: "16px", letterSpacing: "0.03em", textTransform: "uppercase" }}>STOCK REGISTER</div>
        <div style={{ fontSize: "15px", marginTop: "4px", textTransform: "uppercase" }}>(NITRIC ACID)</div>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11.5px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "7px 4px", textAlign: "center", fontWeight: "normal", width: "12%" }}>Date</th>
            <th style={{ border: "1px solid #333", padding: "7px 4px", textAlign: "center", fontWeight: "normal", width: "15%" }}>Opening Qty.</th>
            <th style={{ border: "1px solid #333", padding: "7px 4px", textAlign: "center", fontWeight: "normal", width: "16%" }}>Received Qty.</th>
            <th style={{ border: "1px solid #333", padding: "7px 4px", textAlign: "center", fontWeight: "normal", width: "10%" }}>Total</th>
            <th style={{ border: "1px solid #333", padding: "7px 4px", textAlign: "center", fontWeight: "normal", width: "13%" }}>Consumed</th>
            <th style={{ border: "1px solid #333", padding: "7px 4px", textAlign: "center", fontWeight: "normal", width: "16%" }}>Closing Qty.</th>
            <th style={{ border: "1px solid #333", padding: "7px 4px", textAlign: "center", fontWeight: "normal", width: "18%" }}>Signature</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, i) => (
            <tr key={i} style={{ height: "32px" }}>
              {Array.from({ length: 7 }).map((__, c) => (
                <td key={c} style={{ border: "1px solid #333", padding: "4px" }} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingSupplierEvaluationFormDoc({ fields }) {
  const f = fields;
  const criteria = [
    { sn: "1", label: "QUALITY PERFORMANCE", factor: "QR", rating: "40" },
    { sn: "2", label: "DELIVERY PERFORMANCE", factor: "DR", rating: "30" },
    { sn: "3", label: "COST/PRICE", factor: "CR", rating: "30" },
  ];

  return (
    <div className="doc-body font-sans text-[11.5px] text-gray-900" style={{ lineHeight: "1.45" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "14px", marginBottom: "14px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
        SUPPLIER EVALUATION FORM
      </h2>

      <div style={{ display: "flex", justifyContent: "flex-end", paddingRight: "80px", marginBottom: "10px", fontSize: "11.5px" }}>
        <span>DATE:- {f.date ? <span className="doc-field">{f.date}</span> : ".........................."}</span>
      </div>

      <div style={{ marginBottom: "14px", fontSize: "11.5px", lineHeight: "1.9" }}>
        <div>NAME OF THE SUPPLIER :- {f.supplierName ? <span className="doc-field">{f.supplierName}</span> : "......................................................"}</div>
        <div>ADDRESS :- {f.address ? <span className="doc-field">{f.address}</span> : ".................................................................."}</div>
        <div style={{ paddingLeft: "66px" }}>..................................................................</div>
        <div style={{ marginTop: "6px" }}>ITEM :- {f.item ? <span className="doc-field">{f.item}</span> : "....................................................."}</div>
      </div>

      <div style={{ marginBottom: "8px", fontSize: "11.5px" }}>EVALUATION CRITERIA :-</div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px", marginBottom: "16px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "left", fontWeight: "normal", width: "9%" }}>S.NO.</th>
            <th style={{ border: "1px solid #333", padding: "5px 6px", textAlign: "left", fontWeight: "normal", width: "30%" }}>PERFORMANCE RATING FOR</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "left", fontWeight: "normal", width: "19%" }}>RATING FACTOR</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "left", fontWeight: "normal", width: "20%" }}>STANDARD RATING</th>
            <th style={{ border: "1px solid #333", padding: "5px 4px", textAlign: "left", fontWeight: "normal", width: "22%" }}>SUPPLIER RATING</th>
          </tr>
        </thead>
        <tbody>
          {criteria.map((c) => (
            <tr key={c.sn} style={{ height: "34px" }}>
              <td style={{ border: "1px solid #333", padding: "4px", textAlign: "center" }}>{c.sn}</td>
              <td style={{ border: "1px solid #333", padding: "4px 6px" }}>{c.label}</td>
              <td style={{ border: "1px solid #333", padding: "4px", textAlign: "center" }}>{c.factor}</td>
              <td style={{ border: "1px solid #333", padding: "4px", textAlign: "center" }}>{c.rating}</td>
              <td style={{ border: "1px solid #333", padding: "4px" }} />
            </tr>
          ))}
          <tr style={{ height: "28px" }}>
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333" }} />
            <td style={{ border: "1px solid #333", padding: "4px", textAlign: "center" }}>TOTAL</td>
            <td style={{ border: "1px solid #333", padding: "4px", textAlign: "center" }}>100</td>
            <td style={{ border: "1px solid #333" }} />
          </tr>
        </tbody>
      </table>

      <div style={{ fontSize: "11px", lineHeight: "1.6", marginBottom: "14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
          <span>Quality Rating (QR) =</span>
          <span style={{ display: "inline-block", textAlign: "center" }}>
            <span style={{ display: "block", borderBottom: "1px solid #333", padding: "0 4px" }}>Quantity accepted</span>
            <span style={{ display: "block", padding: "0 4px" }}>Quantity supplied</span>
          </span>
          <span>X &nbsp; 100</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
          <span>Deliver Rating (DR) =</span>
          <span style={{ display: "inline-block", textAlign: "center" }}>
            <span style={{ display: "block", borderBottom: "1px solid #333", padding: "0 4px" }}>No. of deliveries made as per schedule</span>
            <span style={{ display: "block", padding: "0 4px" }}>Total no. of deliveries</span>
          </span>
          <span>X &nbsp; 100</span>
        </div>

        <div>Cost / Price Rating (CR) = Competitive with Market Price</div>
      </div>

      <div style={{ fontSize: "11px", lineHeight: "1.6", marginBottom: "22px" }}>
        <div>Decision Model :</div>
        <div style={{ paddingLeft: "48px" }}>
          <div>Grading 90 &amp; above = Acceptable</div>
          <div>Grading 80 &amp; above but below 90 = Kept under review / Hold</div>
          <div>Grading below 80 = Delete from approved vendor list</div>
        </div>
      </div>

      <div style={{ fontSize: "11px", marginBottom: "38px" }}>Action taken if any :</div>

      <div style={{ textAlign: "right", paddingRight: "40px", fontSize: "11px" }}>
        Signature of Reviewing Authority
      </div>
    </div>
  );
}

const SUPPLIER_ASSESSMENT_ROWS = [
  { sn: "1", criteria: "Years of Manufacturing Experience", policy: "Should have reasonable years of business experience but not less than 5 years" },
  { sn: "2", criteria: "Existing customer base", policy: "A good customer base of reputed companies" },
  { sn: "3", criteria: "Source: dealers/ manufacturers", policy: "Company's preference in order of: 1-Direct manufacturer 2-Dealer" },
  { sn: "4", criteria: "Location", policy: "Rajasthan/ Delhi based supplier preferred" },
  { sn: "5", criteria: "Raw material quality", policy: "Should conform to specification specified by company" },
  { sn: "6", criteria: "Sales tax Registration", policy: "A must" },
  { sn: "7", criteria: "Rates competitiveness", policy: "Must be competitive" },
  { sn: "8", criteria: "Mode of transportation", policy: "Door Service" },
  { sn: "9", criteria: "Transportation charges", policy: "Company would prefer that Vendor should bear Transportation charges" },
  { sn: "10", criteria: "Credit facility", policy: "Minimum 30 days" },
];

function HallmarkingSupplierAssessmentDoc({ fields }) {
  const f = fields;
  return (
    <div className="doc-body font-sans text-[11px] text-gray-900" style={{ lineHeight: "1.35" }}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "10px", letterSpacing: "0.03em", textTransform: "uppercase", fontFamily: "'Times New Roman', serif" }}>
        SUPPLIER ASSESMENT
      </h2>

      <div style={{ fontWeight: "bold", fontSize: "12px", marginBottom: "10px", lineHeight: "1.5" }}>
        <div>Supplier&apos;s Name:- {f.supplierName ? <span className="doc-field">{f.supplierName}</span> : ""}</div>
        <div>Address:- {f.address ? <span className="doc-field">{f.address}</span> : ""}</div>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10.5px", marginBottom: "14px", tableLayout: "fixed" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "4px", textAlign: "left", verticalAlign: "top", fontWeight: "normal", width: "6%" }}>S.<br />No.</th>
            <th style={{ border: "1px solid #333", padding: "4px 6px", textAlign: "left", verticalAlign: "top", fontWeight: "normal", width: "20%" }}>Qualification<br />Criteria</th>
            <th style={{ border: "1px solid #333", padding: "4px 6px", textAlign: "left", verticalAlign: "top", fontWeight: "normal", width: "29%" }}>Company Policy /<br />Standard</th>
            <th style={{ border: "1px solid #333", padding: "4px 6px", textAlign: "left", verticalAlign: "top", fontWeight: "normal", width: "20%" }}>Supplier&apos;s<br />practices<br />/Offer / status</th>
            <th style={{ border: "1px solid #333", padding: "4px 4px", textAlign: "left", verticalAlign: "top", fontWeight: "normal", width: "12%" }}>Standard<br />Rating</th>
            <th style={{ border: "1px solid #333", padding: "4px 4px", textAlign: "left", verticalAlign: "top", fontWeight: "normal", width: "13%" }}>Rating<br />assigned<br />to<br />Vendor</th>
          </tr>
        </thead>
        <tbody>
          {SUPPLIER_ASSESSMENT_ROWS.map((r) => (
            <tr key={r.sn}>
              <td style={{ border: "1px solid #333", padding: "4px", verticalAlign: "top" }}>{r.sn}</td>
              <td style={{ border: "1px solid #333", padding: "4px 6px", verticalAlign: "top" }}>{r.criteria}</td>
              <td style={{ border: "1px solid #333", padding: "4px 6px", verticalAlign: "top" }}>{r.policy}</td>
              <td style={{ border: "1px solid #333", padding: "4px" }} />
              <td style={{ border: "1px solid #333", padding: "4px", textAlign: "center", verticalAlign: "top" }}>10</td>
              <td style={{ border: "1px solid #333", padding: "4px" }} />
            </tr>
          ))}
          <tr style={{ height: "28px" }}>
            <td colSpan={4} style={{ border: "1px solid #333", padding: "4px 6px", verticalAlign: "top" }}>Overall rating</td>
            <td style={{ border: "1px solid #333", padding: "4px", textAlign: "center", verticalAlign: "top" }}>100</td>
            <td style={{ border: "1px solid #333" }} />
          </tr>
        </tbody>
      </table>

      <div style={{ fontSize: "11.5px", marginBottom: "18px" }}>
        <div style={{ marginBottom: "10px" }}>Result of evaluation</div>
        <div style={{ display: "flex", alignItems: "center", gap: "80px", paddingLeft: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <span style={{ display: "inline-block", width: "36px", height: "28px", border: "1px solid #333" }} />
            <span>Acceptable</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <span style={{ display: "inline-block", width: "36px", height: "28px", border: "1px solid #333" }} />
            <span>Not acceptable</span>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", paddingRight: "140px", fontSize: "11.5px", marginBottom: "14px" }}>
        <span>Signature of reviewing authority</span>
        <span>Date: {f.date ? <span className="doc-field">{f.date}</span> : ""}</span>
      </div>

      <div style={{ fontFamily: "'Courier New', monospace", fontWeight: "bold", textDecoration: "underline", fontSize: "11.5px" }}>
        Supplier is acceptable if score is 80 or above
      </div>
    </div>
  );
}

function HallmarkingTestReportAssayGoldDoc({ fields, letterheadConfig }) {
  const f = fields;
  const terms = [
    "The results relate only to the samples tested.",
    "All sampling plans and investigations have limitations imposed by limits of sensitivity of test procedures as well as representative nature of samples.",
    "Laboratory investigations do not conform the final purity of gold but only help in arriving at a conclusion keeping in view the homogeneity of the lot/sample.",
    "Request for any clarification or request for re-checking must be received in the laboratory within 24 hrs by submitting the same jewellery/artifact/sample.",
    "Report will not be issued if presence of Platinum group of metals is detected.",
    "Test results are for information of jewelers and clients only.",
    "This test Report shall not be reproduced except in full, without written approval from our Assaying and Hallmarking Centre.",
  ];

  return (
    <div className="doc-body font-serif text-[11px] text-gray-900" style={{ lineHeight: "1.45" }}>
      {/* Page 1 */}
      <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "15px", marginBottom: "18px", letterSpacing: "0.03em", textTransform: "uppercase" }}>
        TEST REPORT/ASSAY REPORT(GOLD)
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10.5px", tableLayout: "fixed" }}>
        <tbody>
          <tr>
            <td colSpan={4} style={{ border: "1px solid #333", padding: "8px 8px", fontWeight: "bold", lineHeight: "2" }}>
              <div>Receipt Date :Report No. : {f.receiptDateReportNo ? <span className="doc-field">{f.receiptDateReportNo}</span> : ""}</div>
              <div>Date of Assaying/Report : {f.assayingDate ? <span className="doc-field">{f.assayingDate}</span> : ""}</div>
            </td>
          </tr>
          <tr style={{ height: "34px" }}>
            <td style={{ border: "1px solid #333", padding: "5px 6px", fontWeight: "bold", width: "22%", verticalAlign: "top" }}>Name &amp; Address of customer:</td>
            <td colSpan={3} style={{ border: "1px solid #333", padding: "5px 8px", verticalAlign: "top" }}>
              {f.customerNameAddress ? <span className="doc-field">{f.customerNameAddress}</span> : ""}
            </td>
          </tr>
          <tr style={{ height: "32px" }}>
            <td style={{ border: "1px solid #333", padding: "5px 6px", fontWeight: "bold", verticalAlign: "top" }}>Sample details:</td>
            <td colSpan={3} style={{ border: "1px solid #333", padding: "5px 8px", verticalAlign: "top" }}>
              {f.sampleDetails ? <span className="doc-field">{f.sampleDetails}</span> : ""}
            </td>
          </tr>
          <tr style={{ height: "32px" }}>
            <td style={{ border: "1px solid #333", padding: "5px 6px", fontWeight: "bold", verticalAlign: "top" }}>Sample weight in gms:</td>
            <td colSpan={3} style={{ border: "1px solid #333", padding: "5px 8px", verticalAlign: "top" }}>
              {f.sampleWeight ? <span className="doc-field">{f.sampleWeight}</span> : ""}
            </td>
          </tr>
          <tr style={{ height: "32px" }}>
            <td style={{ border: "1px solid #333", padding: "5px 6px", fontWeight: "bold", verticalAlign: "top" }}>Assaying Method used</td>
            <td colSpan={3} style={{ border: "1px solid #333", padding: "5px 8px", verticalAlign: "top" }}>
              {f.assayingMethod ? <span className="doc-field">{f.assayingMethod}</span> : ""}
            </td>
          </tr>
          <tr>
            <td rowSpan={2} style={{ border: "1px solid #333", padding: "5px 6px", fontWeight: "bold", verticalAlign: "middle" }}>Gold content in &permil;</td>
            <td style={{ border: "1px solid #333", padding: "4px", textAlign: "center", width: "24%" }}>S&#x2081; (Value)</td>
            <td style={{ border: "1px solid #333", padding: "4px", textAlign: "center", width: "24%" }}>S&#x2082; (Value)</td>
            <td style={{ border: "1px solid #333", padding: "4px", textAlign: "center", fontWeight: "bold", width: "30%" }}>Mean (Value)</td>
          </tr>
          <tr style={{ height: "36px" }}>
            <td style={{ border: "1px solid #333", padding: "4px" }} />
            <td style={{ border: "1px solid #333", padding: "4px" }} />
            <td style={{ border: "1px solid #333", padding: "4px" }} />
          </tr>
          <tr style={{ height: "34px" }}>
            <td style={{ border: "1px solid #333", padding: "5px 6px", fontWeight: "bold", verticalAlign: "middle" }}>Fineness in &permil;</td>
            <td colSpan={3} style={{ border: "1px solid #333", padding: "5px 8px" }} />
          </tr>
          <tr style={{ height: "28px" }}>
            <td colSpan={4} style={{ border: "1px solid #333", padding: "5px 6px", fontWeight: "bold", fontSize: "10px" }}>
              Deviations from specified Method (if any):--
            </td>
          </tr>
          <tr style={{ height: "28px" }}>
            <td colSpan={4} style={{ border: "1px solid #333", padding: "5px 6px", fontWeight: "bold", fontSize: "10px" }}>
              Unusual Features Observed (if any) :--
            </td>
          </tr>
          <tr>
            <td colSpan={4} style={{ border: "1px solid #333", padding: "6px 8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", marginBottom: "68px", paddingRight: "40px" }}>
                <span>LEGEND:-</span>
                <span>S&#x2081; : SAMPLE 1 &nbsp;&amp;&nbsp; S&#x2082; : SAMPLE 2</span>
                <span />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", paddingRight: "28px" }}>
                <div>ASSAY<br />MASTER</div>
                <div>QUALITY<br />MANAGER</div>
              </div>
            </td>
          </tr>
          <tr>
            <td colSpan={4} style={{ border: "1px solid #333", padding: "6px 8px", fontWeight: "bold", fontSize: "10px", lineHeight: "1.6" }}>
              <div>Sampling as per IS 15820 : 2009 ( BIS Approved Sampling Plan)</div>
              <div>Assaying Method : Fire Assay Method As per IS 1418:2009 for gold</div>
              <div>And</div>
              <div>Presence / Absence of Prohibited elements like Cd, Ru, Ir&amp;Pb</div>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Page 2: TERMS & CONDITIONS OF REPORTING */}
      <div className="page-break-section" style={{ pageBreakBefore: "always", breakBefore: "page", marginTop: "48px", paddingTop: "24px", borderTop: "1px dashed #cbd5e1" }}>
        <div className="screen-only-letterhead">
          <LetterheadHeader config={letterheadConfig} />
        </div>
        <div className="font-sans text-[12px] text-gray-900" style={{ lineHeight: "1.6" }}>
          <h2 style={{ textAlign: "center", fontWeight: "bold", textDecoration: "underline", fontSize: "13.5px", marginBottom: "28px", letterSpacing: "0.02em", textTransform: "uppercase" }}>
            TERMS &amp; CONDITIONS OF REPORTING
          </h2>
          <ol style={{ margin: 0, paddingLeft: "28px", display: "flex", flexDirection: "column", gap: "14px" }}>
            {terms.map((t, i) => (
              <li key={i} style={{ paddingLeft: "8px" }}>{t}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

const DEFAULT_TRAINING_RECORD_ROWS = [
  { training: "Awareness Programme on IS 15820" },
  { training: "" },
  { training: "" },
  { training: "" },
  { separator: true },
  { training: "Operating of XRF" },
  { training: "" },
  { separator: true },
  { training: "Laser Marking" },
  { training: "" },
  { separator: true },
  { training: "Assaying" },
  { training: "" },
  { separator: true },
  { training: "Sampling and Scraping" },
];

function HallmarkingTrainingRecordDoc({ fields }) {
  const f = fields;
  const hasCustomRows = Array.isArray(f.rows) && f.rows.length > 0;
  const rows = hasCustomRows ? f.rows : DEFAULT_TRAINING_RECORD_ROWS;

  return (
    <div className="doc-body font-sans text-[10px] text-gray-900" style={{ lineHeight: "1.35" }}>
      <h1
        style={{
          textAlign: "center",
          fontWeight: "bold",
          textDecoration: "underline",
          fontSize: "14px",
          marginBottom: "18px",
          letterSpacing: "0.02em",
          textTransform: "uppercase",
        }}
      >
        TRAINING RECORD
      </h1>

      <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #000" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "normal", width: "15%" }}>TRAINING</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "normal", width: "17%" }}>EMPL. NAME / DEPT.</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "normal", width: "13%" }}>EDUCATIONAL QUALIFICATION</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "normal", width: "9%" }}>FACULTY</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "normal", width: "9%" }}>DATE OF TRAINING</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "normal", width: "15%" }}>PROVIDED BY</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "normal", width: "12%" }}>EFFECTIVENESS OF TRAINING</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "normal", width: "10%" }}>SIGNATURE</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) =>
            row.separator ? (
              <tr key={idx}>
                <td style={{ border: "1px solid #000", height: "14px", padding: 0 }} />
                <td style={{ border: "1px solid #000", height: "14px", padding: 0 }} />
                <td style={{ border: "1px solid #000", height: "14px", padding: 0 }} />
                <td style={{ border: "1px solid #000", height: "14px", padding: 0 }} />
                <td style={{ border: "1px solid #000", height: "14px", padding: 0 }} />
                <td style={{ border: "1px solid #000", height: "14px", padding: 0 }} />
                <td style={{ border: "1px solid #000", height: "14px", padding: 0 }} />
                <td style={{ border: "1px solid #000", height: "14px", padding: 0 }} />
              </tr>
            ) : (
              <tr key={idx}>
                <td style={{ border: "1px solid #000", height: "28px", padding: "6px 5px", verticalAlign: "top" }}>{row.training || ""}</td>
                <td style={{ border: "1px solid #000", height: "28px", padding: "6px 5px", verticalAlign: "top" }}>{row.employee || row.emp || ""}</td>
                <td style={{ border: "1px solid #000", height: "28px", padding: "6px 5px", verticalAlign: "top" }}>{row.qualification || row.qual || ""}</td>
                <td style={{ border: "1px solid #000", height: "28px", padding: "6px 5px", textAlign: "center", verticalAlign: "middle" }}>{row.faculty || ""}</td>
                <td style={{ border: "1px solid #000", height: "28px", padding: "6px 5px", textAlign: "center", verticalAlign: "middle" }}>{row.date || ""}</td>
                <td style={{ border: "1px solid #000", height: "28px", padding: "6px 5px", textAlign: "center", verticalAlign: "middle" }}>{row.providedBy || ""}</td>
                <td style={{ border: "1px solid #000", height: "28px", padding: "6px 5px", textAlign: "center", verticalAlign: "middle" }}>{row.effectiveness || ""}</td>
                <td style={{ border: "1px solid #000", height: "28px", padding: "6px 5px", textAlign: "center", verticalAlign: "middle" }}>{row.signature || ""}</td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingTrainingFeedbackFormDoc({ fields }) {
  const f = fields;
  const ratingScale = "POOR / SATISFACTORY / GOOD / EXCELLENT";

  return (
    <div className="doc-body font-sans text-[11.5px] text-gray-900" style={{ lineHeight: "1.6" }}>
      <h1
        style={{
          textAlign: "center",
          fontWeight: "bold",
          textDecoration: "underline",
          fontSize: "14.5px",
          marginBottom: "34px",
          letterSpacing: "0.02em",
          textTransform: "uppercase",
        }}
      >
        TRAINING FEEDBACK FORM
      </h1>

      <div style={{ display: "flex", flexDirection: "column", gap: "22px", paddingLeft: "6px", paddingRight: "6px" }}>
        <div>
          <span>DATE : </span>
          {f.date ? <span style={{ fontWeight: "600" }}>{f.date}</span> : null}
        </div>

        <div>
          <span>TOPIC OF TRAINING : </span>
          {f.topic ? (
            <span style={{ borderBottom: "1px dotted #000", display: "inline-block", minWidth: "260px", paddingBottom: "1px" }}>
              {f.topic}
            </span>
          ) : (
            <span>...........................................................</span>
          )}
        </div>

        <div>
          <span>NAME OF FACULTY : </span>
          {f.facultyName ? (
            <span style={{ borderBottom: "1px dotted #000", display: "inline-block", minWidth: "260px", paddingBottom: "1px" }}>
              {f.facultyName}
            </span>
          ) : (
            <span>...........................................................</span>
          )}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "235px 1fr", alignItems: "baseline" }}>
          <span>CONTENT BEING COVERED :</span>
          <span>{f.contentRating || ratingScale}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "235px 1fr", alignItems: "baseline" }}>
          <span>CLARITY OF TOPIC &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; :</span>
          <span>{f.clarityRating || ratingScale}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "235px 1fr", alignItems: "baseline" }}>
          <span>PRESENTATION OF TOPIC :</span>
          <span>{f.presentationRating || ratingScale}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "235px 1fr", alignItems: "baseline" }}>
          <span>INVOLVEMENT OF PERSONS</span>
          <span>{f.involvementRating || ratingScale}</span>
        </div>

        <div style={{ minHeight: "64px" }}>
          <div>ANY COMMENTS / SUGGESTION FOR IMPROVEMENT :</div>
          {f.comments ? <div style={{ marginTop: "8px", whiteSpace: "pre-wrap" }}>{f.comments}</div> : null}
        </div>

        <div style={{ marginTop: "10px" }}>
          <span>NAME OF TRAINEE &nbsp;: </span>
          {f.traineeName ? <span>{f.traineeName}</span> : null}
        </div>

        <div>
          <span>SIGNATURE &nbsp;:</span>
        </div>
      </div>
    </div>
  );
}

function HallmarkingUndertakingConfidentialityDoc({ fields, letterheadConfig }) {
  const f = fields;
  const centreName = (f.centreName || letterheadConfig?.companyName || "").trim();
  const centreAddress = (f.centreAddress || letterheadConfig?.address || "").trim();

  return (
    <div className="doc-body font-serif text-[13px] text-gray-900" style={{ lineHeight: "1.65" }}>
      <h1
        style={{
          textAlign: "center",
          fontWeight: "bold",
          textDecoration: "underline",
          fontSize: "15px",
          marginBottom: "46px",
          letterSpacing: "0.02em",
          textTransform: "uppercase",
        }}
      >
        UNDERTAKING ON CONFIDENTIALITY
      </h1>

      <div style={{ marginBottom: "22px" }}>
        <span>I</span>
        {f.name ? (
          <span style={{ borderBottom: "1px dotted #000", display: "inline-block", minWidth: "230px", paddingLeft: "6px" }}>
            {f.name}
          </span>
        ) : (
          <span>.................................................</span>
        )}
        <span> S/o </span>
        {f.sonOf ? (
          <span style={{ borderBottom: "1px dotted #000", display: "inline-block", minWidth: "230px", paddingLeft: "6px" }}>
            {f.sonOf}
          </span>
        ) : (
          <span>.................................................</span>
        )}
      </div>

      <div style={{ marginBottom: "18px" }}>
        <span>R/o</span>
        {f.residentOf ? (
          <span style={{ borderBottom: "1px dotted #000", display: "inline-block", minWidth: "470px", paddingLeft: "6px" }}>
            {f.residentOf}
          </span>
        ) : (
          <span>......................................................................................................</span>
        )}
      </div>

      <p style={{ textAlign: "left", marginBottom: "85px", lineHeight: "1.55" }}>
        <span style={{ display: "inline-block", width: "22px" }} />
        Hereby confirm that I will do my work honestly &amp; sincerely and keep all the information of{" "}
        {centreName || centreAddress ? (
          <>
            {centreName && <strong style={{ fontWeight: "bold", fontSize: "13.5px" }}>{centreName}</strong>}
            {centreName && centreAddress ? " " : ""}
            {centreAddress && <span style={{ fontSize: "11.5px" }}>{centreAddress}</span>}
          </>
        ) : (
          <span>....................................................................................</span>
        )}{" "}
        confidential and any circumstances,
        will not leak any information what so ever to any unauthorized person. I am liable for any action
        if it is proved that I have leaked any confidential information.
      </p>

      <div style={{ marginTop: "40px" }}>
        <span>(Signature)</span>
      </div>
    </div>
  );
}

function HallmarkingUndertakingJewellersDoc({ fields }) {
  const f = fields;

  return (
    <div className="doc-body font-sans text-[12px] text-gray-900" style={{ lineHeight: "1.6" }}>
      <h1
        style={{
          textAlign: "center",
          fontWeight: "bold",
          textDecoration: "underline",
          fontSize: "14.5px",
          marginBottom: "38px",
          letterSpacing: "0.02em",
          textTransform: "uppercase",
        }}
      >
        UNDERTAKING OF JEWELLERS
      </h1>

      <div
        style={{
          border: "1px solid #000",
          padding: "16px 14px",
          marginBottom: "42px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <div>
          <span>JEWELLERS NAME : </span>
          {f.jewellersName ? (
            <span style={{ borderBottom: "1px dotted #000", display: "inline-block", minWidth: "360px", paddingLeft: "4px" }}>
              {f.jewellersName}
            </span>
          ) : (
            <span>............................................................................................</span>
          )}
        </div>

        <div>
          <span>ADDRESS : </span>
          {f.address ? (
            <span style={{ borderBottom: "1px dotted #000", display: "inline-block", minWidth: "410px", paddingLeft: "4px" }}>
              {f.address}
            </span>
          ) : (
            <span>......................................................................................................</span>
          )}
        </div>

        <div>
          <span>CML NO. : </span>
          {f.cmlNo ? (
            <span style={{ borderBottom: "1px dotted #000", display: "inline-block", minWidth: "415px", paddingLeft: "4px" }}>
              {f.cmlNo}
            </span>
          ) : (
            <span>.......................................................................................................</span>
          )}
        </div>

        <div>
          <span>VALID DATE : </span>
          {f.validDate ? (
            <span style={{ borderBottom: "1px dotted #000", display: "inline-block", minWidth: "395px", paddingLeft: "4px" }}>
              {f.validDate}
            </span>
          ) : (
            <span>..................................................................................................</span>
          )}
        </div>
      </div>

      <p style={{ marginBottom: "36px", paddingLeft: "4px" }}>
        We hereby confirm that all the information given by us are correct and confidential.
      </p>

      <div style={{ marginBottom: "44px", paddingLeft: "4px" }}>
        <strong>NOTE</strong> : Copy of BIS license is enclosed
      </div>

      <div style={{ paddingLeft: "4px", marginTop: "24px" }}>
        <span>(Jewellers Signature)</span>
      </div>
    </div>
  );
}

function HallmarkingXrfSheetGoldDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 21;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-serif text-[10.5px] text-gray-900" style={{ lineHeight: "1.35" }}>
      <h1
        style={{
          textAlign: "center",
          fontWeight: "bold",
          fontSize: "16px",
          marginBottom: "14px",
          letterSpacing: "0.02em",
          textTransform: "uppercase",
        }}
      >
        XRF SHEET (GOLD)
      </h1>

      <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #000" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "6%" }}>S.No</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "9%" }}>Date</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "11%" }}>Job Card<br />No.</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "16%" }}>Name of ITEM</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "7%" }}>Au</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "6%" }}>Cd</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "6%" }}>Ru</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "6%" }}>Ir</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "6%" }}>Os</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "13%" }}>Remarks</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "14%" }}>Signature</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, idx) => (
            <tr key={idx}>
              <td style={{ border: "1px solid #000", height: "23px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "23px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "23px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "23px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "23px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "23px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "23px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "23px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "23px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "23px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "23px", padding: "2px 4px" }} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HallmarkingLaserMarkingSheetDoc({ fields }) {
  const f = fields;
  const totalRows = typeof f.totalRows === "number" ? f.totalRows : 24;
  const rows = Array.from({ length: totalRows });

  return (
    <div className="doc-body font-serif text-[10.5px] text-gray-900" style={{ lineHeight: "1.35" }}>
      <h1
        style={{
          textAlign: "center",
          fontWeight: "bold",
          textDecoration: "underline",
          fontSize: "17px",
          marginBottom: "14px",
          letterSpacing: "0.02em",
        }}
      >
        Laser
      </h1>

      <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #000" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "6%" }}>S.No.</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "10%" }}>Date</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "10%" }}>Marking<br />Time</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "12%" }}>Job Card No.</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "17%" }}>Description (Item)</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "9%" }}>Quantity</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "9%" }}>Purity</th>
            <th style={{ border: "1px solid #000", padding: "5px 4px", textAlign: "center", fontWeight: "bold", width: "27%" }}>HUID No.</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((_, idx) => (
            <tr key={idx}>
              <td style={{ border: "1px solid #000", height: "22px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "22px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "22px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "22px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "22px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "22px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "22px", padding: "2px 4px" }} />
              <td style={{ border: "1px solid #000", height: "22px", padding: "2px 4px" }} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Map template id → renderer component
const RENDERERS = {
  isi_marking_fee_acceptance:          IsiMarkingFeeDoc,
  isi_undertaking_letter:              IsiUndertakingDoc,
  isi_brand_name_declaration:          IsiBrandNameDeclarationDoc,
  isi_scope_of_licence:                IsiScopeOfLicenceDoc,
  isi_sample_offer_letter:             IsiSampleOfferLetterDoc,
  isi_acceptance_sit:                  IsiAcceptanceSitDoc,
  fmcs_application_letter:             FmcsApplicationDoc,
  hallmarking_breakdown_maintenance:   HallmarkingBreakdownMaintenanceDoc,
  hallmarking_laser_marking_sheet:     HallmarkingLaserMarkingSheetDoc,
  hallmarking_training_record:         HallmarkingTrainingRecordDoc,
  hallmarking_training_feedback_form:  HallmarkingTrainingFeedbackFormDoc,
  hallmarking_undertaking_confidentiality: HallmarkingUndertakingConfidentialityDoc,
  hallmarking_undertaking_jewellers:   HallmarkingUndertakingJewellersDoc,
  hallmarking_xrf_sheet_gold:          HallmarkingXrfSheetGoldDoc,
  hallmarking_calibration_schedule:    HallmarkingCalibrationScheduleDoc,
  hallmarking_competence_criteria:     HallmarkingCompetenceCriteriaDoc,
  hallmarking_customer_complaints:     HallmarkingCustomerComplaintsDoc,
  hallmarking_customer_feedback:       HallmarkingCustomerFeedbackDoc,
  hallmarking_equipment_history:       HallmarkingEquipmentHistoryDoc,
  hallmarking_equipment_log:           HallmarkingEquipmentLogDoc,
  hallmarking_finenesses:              HallmarkingFinenessesDoc,
  hallmarking_fire_assay_sheet:        HallmarkingFireAssaySheetDoc,
  hallmarking_goods_receipt_inspection:HallmarkingGoodsReceiptInspectionDoc,
  hallmarking_testing_water_acid:      HallmarkingTestingWaterAcidDoc,
  hallmarking_handling_over_samples:   HallmarkingHandlingOverSamplesDoc,
  hallmarking_incoming_inspection_water:       HallmarkingIncomingInspectionWaterDoc,
  hallmarking_incoming_inspection_metals:      HallmarkingIncomingInspectionMetalsDoc,
  hallmarking_incoming_inspection_nitric_acid: HallmarkingIncomingInspectionNitricAcidDoc,
  hallmarking_intermediate_check_assay_balance: HallmarkingIntermediateCheckAssayBalanceDoc,
  hallmarking_intermediate_check_xrf:          HallmarkingIntermediateCheckXrfDoc,
  hallmarking_job_card:                        HallmarkingJobCardDoc,
  hallmarking_list_of_external_documents:      HallmarkingListOfExternalDocumentsDoc,
  hallmarking_mrm_minutes:                     HallmarkingMrmMinutesDoc,
  hallmarking_mrm_agenda:                      HallmarkingMrmAgendaDoc,
  hallmarking_non_conformity_register:         HallmarkingNonConformityRegisterDoc,
  hallmarking_original_observation_calculation: HallmarkingOriginalObservationCalculationDoc,
  hallmarking_packing_list:                    HallmarkingPackingListDoc,
  hallmarking_preventive_maintenance_utility:  HallmarkingPreventiveMaintenanceUtilityDoc,
  hallmarking_preventive_maintenance_record:   HallmarkingPreventiveMaintenanceRecordDoc,
  hallmarking_process_flow_chart:              HallmarkingProcessFlowChartDoc,
  hallmarking_proficiency_inter_lab_test:      HallmarkingProficiencyInterLabTestDoc,
  hallmarking_purchase_indent:                 HallmarkingPurchaseIndentDoc,
  hallmarking_purchase_order:                  HallmarkingPurchaseOrderDoc,
  hallmarking_qc_plan:                         HallmarkingQcPlanDoc,
  hallmarking_receipt_voucher:                 HallmarkingReceiptVoucherDoc,
  hallmarking_records_of_sample_jewellery:     HallmarkingRecordsOfSampleJewelleryDoc,
  hallmarking_receipt_collection_voucher:      HallmarkingReceiptCollectionVoucherDoc,
  hallmarking_challan_debit_memo:              HallmarkingChallanDebitMemoDoc,
  hallmarking_sample_envelope_test_report:     HallmarkingSampleEnvelopeTestReportDoc,
  hallmarking_sampling_scrapping_method:       HallmarkingSamplingScrappingMethodDoc,
  hallmarking_stock_register_precious_metal:   HallmarkingStockRegisterPreciousMetalDoc,
  hallmarking_customer_order_register:         HallmarkingCustomerOrderRegisterDoc,
  hallmarking_stock_register_nitric_acid:      HallmarkingStockRegisterNitricAcidDoc,
  hallmarking_supplier_evaluation_form:        HallmarkingSupplierEvaluationFormDoc,
  hallmarking_supplier_assessment:             HallmarkingSupplierAssessmentDoc,
  hallmarking_test_report_assay_gold:          HallmarkingTestReportAssayGoldDoc,
  bis_crs_declaration:                 BisCrsDeclarationDoc,
  isi_list_of_machinery:               IsiListofMachineryDoc,
  isi_factory_test_report:             IsiFactoryTestReportDoc,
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
        @page { margin: 14mm 16mm 18mm 16mm; size: A4; }
        body { font-family: 'Times New Roman', serif; font-size: 13px; line-height: 1.7; color: #111; padding: 0; margin: 0; box-sizing: border-box; }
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
          bottom: 0 !important;
          left: 0 !important;
          right: 0 !important;
          margin-top: 0 !important;
          background: #fff !important;
        }
        .print-layout-table, .print-layout-table > thead > tr > th, .print-layout-table > thead > tr > td, .print-layout-table > tbody > tr > td, .print-layout-table > tfoot > tr > td {
          border: none !important;
          padding: 0 !important;
        }
        .screen-only-letterhead { display: none !important; }
        @media print {
          @page { margin: 14mm 16mm 18mm 16mm; size: A4; }
          body { padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .doc-field { background: transparent !important; padding: 0; font-weight: inherit; }
          .page-break-section { margin-top: 0 !important; padding-top: 0 !important; border-top: none !important; }
          .screen-only-letterhead { display: none !important; }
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
                  const orderedEntries = [];
                  const seenSubs = {};
                  folderTemplates.forEach(t => {
                    if (!t.subfolder) {
                      orderedEntries.push({ type: "item", item: t });
                    } else {
                      if (!seenSubs[t.subfolder]) {
                        seenSubs[t.subfolder] = { type: "subfolder", name: t.subfolder, items: [] };
                        orderedEntries.push(seenSubs[t.subfolder]);
                      }
                      seenSubs[t.subfolder].items.push(t);
                    }
                  });
                  const folderEntryCount = orderedEntries.length;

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
                            {folderEntryCount}
                          </span>
                          {isOpen ? <ChevronDown size={14} className="text-gray-500" /> : <ChevronRight size={14} className="text-gray-500" />}
                        </div>
                      </button>
                      {isOpen && (
                        <div className="bg-gray-50/40 divide-y divide-gray-100/70 border-t border-gray-100">
                          {orderedEntries.map((entry, idx) => {
                            const serialNo = idx + 1;
                            if (entry.type === "item") {
                              const t = entry.item;
                              return (
                                <button key={t.id} onClick={() => handleSelectTemplate(t)}
                                  className={`w-full text-left pl-6 pr-3.5 py-2.5 transition cursor-pointer group border-l-2 ${
                                    selectedTemplate?.id === t.id ? "bg-indigo-50/70 border-indigo-600" : "border-transparent hover:bg-gray-100/60"
                                  }`}>
                                  <div className="flex items-start gap-2.5">
                                    <div className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 text-[10px] font-bold transition-colors ${
                                      selectedTemplate?.id === t.id ? "bg-indigo-600 text-white" : "bg-white border border-gray-200 text-gray-700 group-hover:border-indigo-300 group-hover:text-indigo-700"
                                    }`}>
                                      {serialNo}
                                    </div>
                                    <p className={`text-xs leading-snug pt-0.5 ${
                                      selectedTemplate?.id === t.id ? "text-indigo-800 font-bold" : "text-gray-800 font-semibold"
                                    }`}>{t.name}</p>
                                  </div>
                                </button>
                              );
                            }

                            const subKey = `${folderName}/${entry.name}`;
                            const isSubOpen = !!openFolders[subKey];
                            return (
                              <div key={subKey}>
                                <button
                                  type="button"
                                  onClick={() => toggleFolder(subKey)}
                                  className="w-full text-left pl-6 pr-3.5 py-2.5 flex items-center justify-between hover:bg-gray-100/70 transition cursor-pointer"
                                >
                                  <div className="flex items-center gap-2.5">
                                    <div className="w-5 h-5 rounded-md bg-white border border-gray-200 text-gray-700 flex items-center justify-center flex-shrink-0 text-[10px] font-bold">
                                      {serialNo}
                                    </div>
                                    <div className="w-5 h-5 rounded bg-amber-50 border border-amber-200/70 text-amber-600 flex items-center justify-center flex-shrink-0">
                                      {isSubOpen ? <FolderOpen size={11} /> : <Folder size={11} />}
                                    </div>
                                    <span className="text-xs font-bold text-gray-900">{entry.name}</span>
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[10px] bg-white border border-gray-200 text-gray-700 px-1.5 py-0.5 rounded-full font-bold">
                                      {entry.items.length}
                                    </span>
                                    {isSubOpen ? <ChevronDown size={13} className="text-gray-500" /> : <ChevronRight size={13} className="text-gray-500" />}
                                  </div>
                                </button>
                                {isSubOpen && (
                                  <div className="bg-white/70 divide-y divide-gray-100 border-t border-gray-100">
                                    {entry.items.map((t, sIdx) => (
                                      <button key={t.id} onClick={() => handleSelectTemplate(t)}
                                        className={`w-full text-left pl-11 pr-3.5 py-2 transition cursor-pointer group border-l-2 ${
                                          selectedTemplate?.id === t.id ? "bg-indigo-50/70 border-indigo-600" : "border-transparent hover:bg-gray-100/60"
                                        }`}>
                                        <div className="flex items-start gap-2">
                                          <div className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center flex-shrink-0 text-[9.5px] font-bold transition-colors ${
                                            selectedTemplate?.id === t.id ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-700 group-hover:bg-indigo-50 group-hover:text-indigo-700"
                                          }`}>
                                            {sIdx + 1}
                                          </div>
                                          <p className={`text-xs leading-snug ${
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
                      {selectedTemplate.subfolder ? ` / ${selectedTemplate.subfolder}` : ""}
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
                            <table className="print-layout-table" style={{ width: '100%', borderCollapse: 'collapse', flex: 1 }}>
                              <thead>
                                <tr>
                                  <td style={{ border: 'none', padding: 0 }}>
                                    <LetterheadHeader config={letterheadConfig} />
                                  </td>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td style={{ border: 'none', padding: 0, verticalAlign: 'top' }}>
                                    {Renderer ? <Renderer fields={fieldValues} letterheadConfig={letterheadConfig} /> : (
                                      <p className="text-sm text-gray-400 text-center py-10">No renderer for this template.</p>
                                    )}
                                  </td>
                                </tr>
                              </tbody>
                              <tfoot>
                                <tr>
                                  <td style={{ border: 'none', padding: 0, height: '55px' }} />
                                </tr>
                              </tfoot>
                            </table>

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
