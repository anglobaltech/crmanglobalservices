/**
 * Document Templates for CRM AN GLOBAL SERVICES
 *
 * Each template has:
 *  - id: unique key
 *  - name: display name
 *  - serviceType: isi | fmcs | hallmarking | bis_crs
 *  - fields: array of dynamic (fillable) field definitions
 *  - renderTemplate(fields): function that returns the document HTML/structure
 *
 * Fields types: "text" | "date" | "number" | "select"
 */

export const DOCUMENT_TEMPLATES = [
  // ─────────────────────────────────────────────
  // ISI TEMPLATES
  // ─────────────────────────────────────────────
  {
    id: "isi_marking_fee_acceptance",
    name: "Acceptance of Rate of Marking Fee",
    serviceType: "isi",
    fields: [
      { id: "applicationRef",   label: "Application Reference No.", type: "text",   placeholder: "e.g. CM/A-00000000" },
      { id: "productName",      label: "Product Name",              type: "text",   placeholder: "e.g. Product Name" },
      { id: "isStandard",       label: "IS Standard No.",           type: "text",   placeholder: "e.g. IS 00000:YYYY" },
      { id: "unitQuantity",     label: "Unit Quantity",             type: "text",   placeholder: "e.g. 100 units / pieces" },
      { id: "unitRate",         label: "Unit Rate (Rs.)",           type: "text",   placeholder: "e.g. 0.00" },
      { id: "feeLargeScale",    label: "Min. Fee – Large Scale (Rs.)",  type: "number", placeholder: "e.g. 100000" },
      { id: "feeMediumScale",   label: "Min. Fee – Medium Scale (Rs.)", type: "number", placeholder: "e.g. 80000" },
      { id: "feeSmallScale",    label: "Min. Fee – Small Scale (Rs.)",  type: "number", placeholder: "e.g. 50000" },
      { id: "feeMicroScale",    label: "Min. Fee – Micro Scale (Rs.)",  type: "number", placeholder: "e.g. 25000" },
      { id: "place",            label: "Place",                     type: "text",   placeholder: "e.g. City Name, State" },
      { id: "date",             label: "Date",                      type: "date",   placeholder: "" },
      { id: "signature",        label: "Signature Text (Optional)", type: "text",   placeholder: "e.g. Authorized Signatory (leave empty for blank line)" },
      { id: "signatoryName",    label: "Signatory Name",            type: "text",   placeholder: "e.g. Authorized Signatory" },
      { id: "designation",      label: "Designation",               type: "text",   placeholder: "e.g. Director / Partner / Proprietor" },
      { id: "seal",             label: "Seal / Stamp Text (Optional)", type: "text", placeholder: "e.g. Company Seal (leave empty for blank line)" },
    ],
  },
  {
    id: "isi_undertaking_letter",
    name: "Declaration of T&C after Licence",
    serviceType: "isi",
    fields: [
      { id: "bpbo",              label: "BPBO Name",                               type: "text",   placeholder: "e.g. BIS Branch Office / BPBO" },
      { id: "signatoryName",     label: "Applicant Name",                          type: "text",   placeholder: "e.g. Authorized Signatory" },
      { id: "designation",       label: "Designation",                             type: "text",   placeholder: "e.g. Director / Partner / Proprietor" },
      { id: "applicationDate",   label: "Application Date",                        type: "date",   placeholder: "" },
      { id: "productName",       label: "Product Name",                            type: "text",   placeholder: "e.g. Product Name" },
      { id: "isStandard",        label: "IS Standard No.",                         type: "text",   placeholder: "e.g. IS 00000:YYYY" },
      { id: "factoryAddress",    label: "Factory Address",                         type: "text",   placeholder: "e.g. Plot No., Industrial Area, City, State - PIN" },
      { id: "date",              label: "Date of Letter",                          type: "date",   placeholder: "" },
    ],
  },
  {
    id: "isi_brand_name_declaration",
    name: "Brand Name Declaration (ANNEX G – CM/PF307)",
    serviceType: "isi",
    fields: [
      { id: "applicationNo",      label: "Application No. / Licence No.",           type: "text",   placeholder: "e.g. Application No." },
      { id: "licenceValidUpto",   label: "Licence Valid Upto",                      type: "text",   placeholder: "e.g. DD/MM/YYYY or NA" },
      { id: "companyName",        label: "Name of Manufacturer / Company",          type: "text",   placeholder: "e.g. ABC Manufacturing Pvt. Ltd." },
      { id: "address",            label: "Address of Manufacturer",                 type: "text",   placeholder: "e.g. Plot No., Industrial Area, City, PIN" },
      { id: "brandNameUsed",      label: "Brand Name / Trademark(s) Being Used",    type: "text",   placeholder: "e.g. Brand Name / Trademark" },
      { id: "brandNameMarked",    label: "Brand Name to be Marked on Product (a)",  type: "text",   placeholder: "e.g. Brand Name to be Marked" },
      { id: "ownedBy",            label: "Owned by Self or Others",                 type: "text",   placeholder: "e.g. Owned / Others" },
      { id: "registeredStatus",   label: "Registered / Unregistered",               type: "text",   placeholder: "e.g. Registered / Unregistered" },
      { id: "dateOfRegistration", label: "Date of Registration / Introduction",     type: "date",   placeholder: "" },
      { id: "place",              label: "Place",                                   type: "text",   placeholder: "e.g. City Name, State" },
      { id: "date",               label: "Date",                                    type: "date",   placeholder: "" },
      { id: "signatoryName",      label: "Signatory Name",                          type: "text",   placeholder: "e.g. Authorized Signatory" },
      { id: "designation",        label: "Designation",                             type: "text",   placeholder: "e.g. Director / Partner / Proprietor" },
    ],
  },
  {
    id: "isi_scope_of_licence",
    name: "Scope of Licence",
    serviceType: "isi",
    fields: [
      { id: "companyName",         label: "Company / Firm Name",              type: "text", placeholder: "e.g. ABC Manufacturing Pvt. Ltd." },
      { id: "address",             label: "Factory Address",                  type: "text", placeholder: "e.g. Plot No., Industrial Area, City, State, PIN" },
      { id: "productName",         label: "Product Name (in paragraph)",      type: "text", placeholder: "e.g. Product Name" },
      { id: "isStandard",          label: "IS Standard No.",                  type: "text", placeholder: "e.g. IS 00000:YYYY" },
      { id: "tableProductName",    label: "Table – Name of Product",          type: "text", placeholder: "e.g. Product Name" },
      { id: "modelName",           label: "Table – Model Name",               type: "text", placeholder: "e.g. Model / Variety / Grade" },
      { id: "performanceCategory", label: "Table – Performance Category",     type: "text", placeholder: "e.g. Category / Size / Specification" },
      { id: "place",               label: "Place",                            type: "text", placeholder: "e.g. City Name, State" },
      { id: "date",                label: "Date",                             type: "date", placeholder: "" },
      { id: "signatoryName",       label: "Signatory Name",                   type: "text", placeholder: "e.g. Authorized Signatory" },
      { id: "designation",         label: "Designation",                      type: "text", placeholder: "e.g. Director / Partner / Proprietor" },
    ],
  },
  {
    id: "isi_sample_offer_letter",
    name: "Sample Offer Letter",
    serviceType: "isi",
    fields: [
      { id: "bpbo",           label: "BIS BPBO / Office",               type: "text", placeholder: "e.g. BIS Branch Office / BPBO" },
      { id: "isStandard",     label: "IS Standard No.",                 type: "text", placeholder: "e.g. IS 00000:YYYY" },
      { id: "inspectionDate", label: "BIS Inspection Visit Date",       type: "date", placeholder: "" },
      { id: "product1Name",   label: "Row 1 – Product Name",            type: "text", placeholder: "e.g. Product Variety 1" },
      { id: "product1Dim",    label: "Row 1 – Dimension",               type: "text", placeholder: "e.g. Size / Dimension" },
      { id: "product1BNo",    label: "Row 1 – Batch No. (B.No.)",       type: "text", placeholder: "e.g. Batch No." },
      { id: "product1Dom",    label: "Row 1 – Date of Mfg. (D.O.M.)",  type: "text", placeholder: "e.g. DD.MM.YYYY" },
      { id: "product1Qty",    label: "Row 1 – Quantity (Pieces)",       type: "text", placeholder: "e.g. 50" },
      { id: "product2Name",   label: "Row 2 – Product Name",            type: "text", placeholder: "e.g. Product Variety 2" },
      { id: "product2Dim",    label: "Row 2 – Dimension",               type: "text", placeholder: "e.g. Size / Dimension" },
      { id: "product2BNo",    label: "Row 2 – Batch No. (B.No.)",       type: "text", placeholder: "e.g. Batch No." },
      { id: "product2Dom",    label: "Row 2 – Date of Mfg. (D.O.M.)",  type: "text", placeholder: "e.g. DD.MM.YYYY" },
      { id: "product2Qty",    label: "Row 2 – Quantity (Pieces)",       type: "text", placeholder: "e.g. 30" },
    ],
  },
  {
    id: "isi_acceptance_sit",
    name: "Acceptance of Scheme of Inspection and Testing",
    serviceType: "isi",
    fields: [
      { id: "topDate",          label: "Top Dated",                 type: "date",   placeholder: "" },
      { id: "productName",      label: "Product Name",              type: "text",   placeholder: "e.g. Product Name" },
      { id: "isStandard",       label: "IS Standard No.",           type: "text",   placeholder: "e.g. IS 00000:YYYY" },
      { id: "schemeReference",  label: "Scheme Reference",          type: "text",   placeholder: "e.g. (PM/IS 00000/Version/Date)" },
      { id: "place",            label: "Place",                     type: "text",   placeholder: "e.g. City Name, State" },
      { id: "date",             label: "Date",                      type: "date",   placeholder: "" },
      { id: "signatoryName",    label: "Signatory Name",            type: "text",   placeholder: "e.g. Authorized Signatory" },
      { id: "designation",      label: "Designation",               type: "text",   placeholder: "e.g. Director / Partner / Proprietor" },
    ],
  },
  {
    id: "isi_list_of_machinery",
    name: "ISI List of Machinery",
    serviceType: "isi",
    fields: [
      {
        id: "machines",
        label: "Machinery Details",
        type: "table",
        columns: [
          { key: "date", label: "Date of Installation", type: "text", placeholder: "e.g. DD.MM.YYYY" },
          { key: "machinery", label: "Machinery", type: "text", placeholder: "e.g. Machine / Equipment Name" },
          { key: "make", label: "Make", type: "text", placeholder: "e.g. Make / Manufacturer" },
          { key: "capacity", label: "Capacity", type: "text", placeholder: "e.g. Capacity / Output" },
          { key: "number", label: "Number Of Machine", type: "text", placeholder: "e.g. 1" },
          { key: "remarks", label: "Remarks", type: "text", placeholder: "Optional remarks" }
        ]
      }
    ],
  },
  {
    id: "isi_factory_test_report",
    name: "Factory Test Report",
    serviceType: "isi",
    fields: [
      { id: "applicantName", label: "Name of Applicant", type: "text", placeholder: "e.g. ABC Manufacturing Pvt. Ltd." },
      { id: "applicantAddress", label: "Address of Applicant", type: "text", placeholder: "e.g. Plot No., Industrial Area, City, State - PIN" },
      { id: "isNo", label: "IS No.", type: "text", placeholder: "e.g. IS 00000:YYYY" },
      { id: "productName", label: "Product Name", type: "text", placeholder: "e.g. Product Name" },
      { id: "type", label: "Type", type: "text", placeholder: "e.g. Type / Grade / Variety" },
      { id: "batchNo", label: "Batch no", type: "text", placeholder: "e.g. Batch / Lot No." },
      { id: "dom", label: "Date of Manufacturing", type: "text", placeholder: "e.g. DD.MM.YYYY" },
      { id: "dot", label: "Date of testing", type: "text", placeholder: "e.g. DD.MM.YYYY" },
      { id: "declaredValue", label: "Declared value", type: "text", placeholder: "e.g. Declared Specification / Size" },
      {
        id: "tests",
        label: "Test Details",
        type: "table",
        columns: [
          { key: "sn", label: "S.N", type: "text", placeholder: "1" },
          { key: "requirements", label: "Requirements", type: "text", placeholder: "e.g. Parameter / Characteristic" },
          { key: "isCodeRef", label: "IS code Ref", type: "text", placeholder: "e.g. IS Clause Ref" },
          { key: "clause", label: "Clause", type: "text", placeholder: "e.g. Clause 4.1" },
          { key: "value", label: "Value as per specification", type: "text", placeholder: "e.g. Min 50% / Required value" },
          { key: "results", label: "Results", type: "text", placeholder: "e.g. Observed result / Conforms" }
        ]
      }
    ],
  },

  // ─────────────────────────────────────────────
  // FMCS TEMPLATES
  // ─────────────────────────────────────────────

  {
    id: "fmcs_application_letter",
    name: "FMCS Application Cover Letter",
    serviceType: "fmcs",
    fields: [
      { id: "companyName",      label: "Company / Firm Name",       type: "text",   placeholder: "e.g. Foreign Manufacturer Ltd." },
      { id: "productName",      label: "Product Name",              type: "text",   placeholder: "e.g. Product Name" },
      { id: "bisOffice",        label: "BIS Office (Region)",       type: "text",   placeholder: "e.g. BIS Head Office / Region, New Delhi" },
      { id: "refNo",            label: "Reference No.",             type: "text",   placeholder: "e.g. Ref. No." },
      { id: "place",            label: "Place",                     type: "text",   placeholder: "e.g. City Name, Country" },
      { id: "date",             label: "Date",                      type: "date",   placeholder: "" },
      { id: "signatoryName",    label: "Signatory Name",            type: "text",   placeholder: "e.g. Authorized Signatory" },
      { id: "designation",      label: "Designation",               type: "text",   placeholder: "e.g. Director / Authorized Signatory" },
    ],
  },

  // ─────────────────────────────────────────────
  // HALLMARKING TEMPLATES
  // ─────────────────────────────────────────────
  {
    id: "hallmarking_breakdown_maintenance",
    name: "Breakdown Maintenance",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      {
        id: "totalRows",
        label: "Table Rows (Default: 20)",
        type: "blank_rows",
        defaultRows: 20,
      },
    ],
  },
  {
    id: "hallmarking_calibration_schedule",
    name: "Calibration Schedule of Testing & Inspection Equipments",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      {
        id: "totalRows",
        label: "Table Rows (Default: 20)",
        type: "blank_rows",
        defaultRows: 20,
      },
    ],
  },
  {
    id: "hallmarking_competence_criteria",
    name: "Competence Criteria",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      {
        id: "criteria",
        label: "Competence Criteria Rows (Optional – defaults to standard 3 rows)",
        type: "table",
        columns: [
          { key: "sn",            label: "S. No.",                                                type: "text", placeholder: "e.g. 1." },
          { key: "designation",   label: "Designation",                                           type: "text", placeholder: "e.g. Quality Manager" },
          { key: "qualification", label: "Minimum Academic & Professional Qualification Required", type: "text", placeholder: "e.g. Graduate / Post Graduate" },
          { key: "experience",    label: "Minimum Experience / Competence Required",              type: "text", placeholder: "e.g. General Mgmt. with awareness of IS 15820" },
          { key: "remarks",       label: "Remarks",                                               type: "text", placeholder: "Optional remarks" },
        ],
      },
    ],
  },
  {
    id: "hallmarking_customer_complaints",
    name: "Record of Customer Complaints",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      {
        id: "totalRows",
        label: "Table Rows (Default: 20)",
        type: "blank_rows",
        defaultRows: 20,
      },
    ],
  },
  {
    id: "hallmarking_customer_feedback",
    name: "Customer Feedback",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      {
        id: "customerNameAddress",
        label: "Customer's Name & Address (Optional)",
        type: "text",
        placeholder: "Leave blank for printable form",
      },
    ],
  },
  {
    id: "hallmarking_equipment_history",
    name: "Equipment History",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "equipmentName",   label: "Name Of Equipment (Optional)",     type: "text", placeholder: "Leave blank for printable form" },
      { id: "make",            label: "Make (Optional)",                  type: "text", placeholder: "Leave blank for printable form" },
      { id: "dateOfPurchase",  label: "Date of Purchase (Optional)",      type: "text", placeholder: "Leave blank for printable form" },
      { id: "serialModelType", label: "S.No. / Model / Type (Optional)",  type: "text", placeholder: "Leave blank for printable form" },
      { id: "rangeAccuracy",   label: "Range & Accuracy (Optional)",      type: "text", placeholder: "Leave blank for printable form" },
    ],
  },
  {
    id: "hallmarking_equipment_log",
    name: "Equipment Log",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "equipmentName",   label: "Name Of Equipment (Optional)",    type: "text", placeholder: "Leave blank for printable form" },
      { id: "make",            label: "Make (Optional)",                 type: "text", placeholder: "Leave blank for printable form" },
      { id: "serialModelType", label: "S.No. / Model / Type (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "range",           label: "Range (Optional)",                type: "text", placeholder: "Leave blank for printable form" },
    ],
  },
  {
    id: "hallmarking_finenesses",
    name: "Hallmarking Finenesses (Gold)",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [],
  },
  {
    id: "hallmarking_fire_assay_sheet",
    name: "Fire Assay Sheet",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      {
        id: "totalRows",
        label: "Table Rows (Default: 20)",
        type: "blank_rows",
        defaultRows: 20,
      },
    ],
  },

  // ─────────────────────────────────────────────
  // BIS CRS TEMPLATES
  // ─────────────────────────────────────────────
  {
    id: "bis_crs_declaration",
    name: "BIS CRS Declaration of Conformity",
    serviceType: "bis_crs",
    fields: [
      { id: "companyName",      label: "Company / Importer Name",   type: "text",   placeholder: "e.g. Importer / Manufacturer Name" },
      { id: "productName",      label: "Product Name",              type: "text",   placeholder: "e.g. Product Name" },
      { id: "modelNo",          label: "Model No.",                 type: "text",   placeholder: "e.g. Model / Variety No." },
      { id: "crsRegistrationNo",label: "CRS Registration No.",      type: "text",   placeholder: "e.g. CRS Registration No. / R-Number" },
      { id: "testReportNo",     label: "Test Report No.",           type: "text",   placeholder: "e.g. Test Report No." },
      { id: "labName",          label: "Testing Lab Name",          type: "text",   placeholder: "e.g. NABL Accredited Testing Lab" },
      { id: "place",            label: "Place",                     type: "text",   placeholder: "e.g. City Name" },
      { id: "date",             label: "Date",                      type: "date",   placeholder: "" },
      { id: "signatoryName",    label: "Signatory Name",            type: "text",   placeholder: "e.g. Authorized Signatory" },
      { id: "designation",      label: "Designation",               type: "text",   placeholder: "e.g. Director / Authorized Signatory" },
    ],
  },
];

/** Get all templates for a given service type */
export function getTemplatesByServiceType(serviceType) {
  return DOCUMENT_TEMPLATES.filter(t => t.serviceType === serviceType);
}

/** Get a single template by id */
export function getTemplateById(id) {
  return DOCUMENT_TEMPLATES.find(t => t.id === id) || null;
}
