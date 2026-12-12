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
  {
    id: "hallmarking_goods_receipt_inspection",
    name: "Goods Receipt / Inspection Record",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "supplierName",    label: "Supplier Name (Optional)",     type: "text", placeholder: "Leave blank for printable form" },
      { id: "dateOfInspection",label: "Date of Inspection (Optional)",type: "text", placeholder: "Leave blank for printable form" },
      { id: "address",         label: "Address (Optional)",           type: "text", placeholder: "Leave blank for printable form" },
      { id: "itemName",        label: "Item Name (Optional)",         type: "text", placeholder: "Leave blank for printable form" },
      { id: "invoiceNo",       label: "Invoice/Bill No (Optional)",   type: "text", placeholder: "Leave blank for printable form" },
      { id: "quantityReceived",label: "Quantity Received (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "totalRows",       label: "Table Rows (Default: 5)",      type: "blank_rows", defaultRows: 5 },
    ],
  },
  {
    id: "hallmarking_testing_water_acid",
    name: "Testing of Distilled Water and Nitric Acid",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      {
        id: "totalRows",
        label: "Table Rows (Default: 15)",
        type: "blank_rows",
        defaultRows: 15,
      },
    ],
  },
  {
    id: "hallmarking_handling_over_samples",
    name: "Handling Over of Samples",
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
    id: "hallmarking_incoming_inspection_water",
    name: "Incoming Inspection Record (For Distilled Water)",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "supplierName",    label: "Name of Supplier (Optional)",   type: "text", placeholder: "Leave blank for printable form" },
      { id: "dateOfInspection",label: "Date of Inspection (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "address",         label: "Address (Optional)",            type: "text", placeholder: "Leave blank for printable form" },
      { id: "invoiceNo",       label: "Invoice/Bill No (Optional)",    type: "text", placeholder: "Leave blank for printable form" },
      { id: "quantityReceived",label: "Quantity Received (Optional)",  type: "text", placeholder: "Leave blank for printable form" },
    ],
  },
  {
    id: "hallmarking_incoming_inspection_metals",
    name: "Incoming Inspection Record (For Metals)",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "testedBy",        label: "Tested By (Optional)",          type: "text", placeholder: "Leave blank for printable form" },
      { id: "dateOfInspection",label: "Date of Inspection (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "address",         label: "Address (Optional)",            type: "text", placeholder: "Leave blank for printable form" },
      { id: "metalName",       label: "Metal Name (Optional)",        type: "text", placeholder: "Leave blank for printable form" },
      { id: "invoiceNo",       label: "Invoice/Bill No (Optional)",    type: "text", placeholder: "Leave blank for printable form" },
      { id: "quantityReceived",label: "Quantity Received (Optional)",  type: "text", placeholder: "Leave blank for printable form" },
    ],
  },
  {
    id: "hallmarking_incoming_inspection_nitric_acid",
    name: "Incoming Inspection Record (For Nitric Acid)",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "supplierName",    label: "Name of Supplier (Optional)",   type: "text", placeholder: "Leave blank for printable form" },
      { id: "dateOfInspection",label: "Date of Inspection (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "address",         label: "Address (Optional)",            type: "text", placeholder: "Leave blank for printable form" },
      { id: "invoiceNo",       label: "Invoice/Bill No (Optional)",    type: "text", placeholder: "Leave blank for printable form" },
      { id: "quantityReceived",label: "Quantity Received (Optional)",  type: "text", placeholder: "Leave blank for printable form" },
    ],
  },
  {
    id: "hallmarking_intermediate_check_assay_balance",
    name: "Intermediate Check of Assay Balance",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "equipmentName",  label: "Equipment Name (Optional)",   type: "text", placeholder: "Leave blank for printable form" },
      { id: "dateOfChecking", label: "Date of Checking (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "serialNo",       label: "S. No (Optional)",            type: "text", placeholder: "Leave blank for printable form" },
      { id: "makeModelNo",    label: "Make / Model No. (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "totalRows",      label: "Table Rows (Default: 5)",     type: "blank_rows", defaultRows: 5 },
    ],
  },
  {
    id: "hallmarking_intermediate_check_xrf",
    name: "Intermediate Check of XRF",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "equipmentName",  label: "Equipment Name (Optional)",   type: "text", placeholder: "Leave blank for printable form" },
      { id: "dateOfChecking", label: "Date of Checking (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "makeModelNo",    label: "Make / Model No. (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "totalRows",      label: "Table Rows (Default: 13)",    type: "blank_rows", defaultRows: 13 },
    ],
  },
  {
    id: "hallmarking_job_card",
    name: "Job Card",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "date",        label: "Date (Optional)",         type: "text", placeholder: "Leave blank for printable form" },
      { id: "jobCardNo",   label: "Job Card No. (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "boxNo",       label: "Box No. (Optional)",      type: "text", placeholder: "Leave blank for printable form" },
      { id: "grossWeight", label: "Gross Weight (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "totalPieces", label: "Total Pieces (Optional)", type: "text", placeholder: "Leave blank for printable form" },
    ],
  },
  {
    id: "hallmarking_list_of_external_documents",
    name: "List of External Documents",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      {
        id: "documents",
        label: "External Documents (Optional – defaults to standard 3 IS codes)",
        type: "table",
        columns: [
          { key: "sn",    label: "S.No.",            type: "text", placeholder: "e.g. 1." },
          { key: "name",  label: "Name of Document", type: "text", placeholder: "Document title" },
          { key: "docNo", label: "Document No.",     type: "text", placeholder: "e.g. IS 15820:2024" },
        ],
      },
    ],
  },
  {
    id: "hallmarking_mrm_minutes",
    name: "Minutes of MRM",
    serviceType: "hallmarking",
    folder: "Audit papers",
    subfolder: "MRM",
    fields: [
      { id: "iqaDate", label: "IQA Conducted Date (Optional)", type: "text", placeholder: "e.g. 25.10.2026" },
      {
        id: "rows",
        label: "Custom MRM Rows (Optional – defaults to standard 10 agenda points)",
        type: "table",
        columns: [
          { key: "sn",             label: "S.NO.",                         type: "text", placeholder: "1" },
          { key: "agenda",         label: "AGENDA POINTS",                 type: "text", placeholder: "Agenda point" },
          { key: "discussion",     label: "DISCUSSION",                    type: "text", placeholder: "Discussion details" },
          { key: "actionRequired", label: "ACTION REQUIRED (IF ANY)",      type: "text", placeholder: "Action required" },
          { key: "responsibility", label: "RESPONSIBILITY",                type: "text", placeholder: "Person / Role" },
          { key: "targetDate",     label: "TARGET DATE",                   type: "text", placeholder: "Target date" },
          { key: "remarks",        label: "REMARKS AND FOLLOW UP ACTIONS", type: "text", placeholder: "Remarks" },
        ],
      },
    ],
  },
  {
    id: "hallmarking_mrm_agenda",
    name: "Agenda for Management Review Meeting",
    serviceType: "hallmarking",
    folder: "Audit papers",
    subfolder: "MRM",
    fields: [
      { id: "mrmNo",       label: "MRM No.",          type: "text", placeholder: "e.g. JHC/01" },
      { id: "date",        label: "Date",             type: "text", placeholder: "e.g. 09/11/2026" },
      { id: "meetingDate", label: "M.R.M. Date",      type: "text", placeholder: "e.g. 09/11/2026" },
      { id: "meetingTime", label: "M.R.M. Time",      type: "text", placeholder: "e.g. 4:30 pm" },
      {
        id: "persons",
        label: "Persons Required to Attend (Dynamic Names)",
        type: "table",
        columns: [
          { key: "name", label: "Person Name", type: "text", placeholder: "e.g. Mr. / Ms. Full Name" },
        ],
      },
    ],
  },
  {
    id: "hallmarking_non_conformity_register",
    name: "Non-Conformity Register",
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
    id: "hallmarking_original_observation_calculation",
    name: "Original Observation and Calculation",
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
    id: "hallmarking_packing_list",
    name: "Packing List",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "date",          label: "Date (Optional)",                    type: "text", placeholder: "Leave blank for printable form" },
      { id: "jewelerName",   label: "From Name of Jeweler (Optional)",    type: "text", placeholder: "Leave blank for printable form" },
      { id: "address",       label: "Address (Optional)",                 type: "text", placeholder: "Leave blank for printable form" },
      { id: "cmlNo",         label: "CML/No. (Optional)",                 type: "text", placeholder: "Leave blank for printable form" },
      { id: "validDate",     label: "Valid Date (Optional)",              type: "text", placeholder: "Leave blank for printable form" },
      { id: "issueVoucher",  label: "Issue Voucher No. (Optional)",       type: "text", placeholder: "Leave blank for printable form" },
      { id: "telNo",         label: "Tel No. (Optional)",                 type: "text", placeholder: "Leave blank for printable form" },
      { id: "angdiaName",    label: "Delivery by Angdia Name (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "totalRows",     label: "Table Rows (Default: 10)",           type: "blank_rows", defaultRows: 10 },
    ],
  },
  {
    id: "hallmarking_preventive_maintenance_utility",
    name: "Preventive Maintenance Plan for Utility Equipments",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [],
  },
  {
    id: "hallmarking_preventive_maintenance_record",
    name: "Preventive Maintenance Record",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "utilityName", label: "Name of Utility (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "monthYear",   label: "Month & Year (Optional)",    type: "text", placeholder: "Leave blank for printable form" },
    ],
  },
  {
    id: "hallmarking_process_flow_chart",
    name: "Process Flow Chart",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [],
  },
  {
    id: "hallmarking_proficiency_inter_lab_test",
    name: "Proficiency & Inter Lab Test",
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
    id: "hallmarking_purchase_indent",
    name: "Purchase Indent",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "indentNo",       label: "Indent No (Optional)",                 type: "text", placeholder: "Leave blank for printable form" },
      { id: "indentDate",     label: "Indent Date (Optional)",               type: "text", placeholder: "Leave blank for printable form" },
      { id: "indentorName",   label: "Name of Indentor (Optional)",          type: "text", placeholder: "Leave blank for printable form" },
      { id: "deliveryDate",   label: "Required date of delivery (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "designation",    label: "Designation (Optional)",               type: "text", placeholder: "Leave blank for printable form" },
      { id: "consumable",     label: "Consumable (Optional)",                type: "text", placeholder: "Leave blank for printable form" },
      { id: "nonConsumable",  label: "Non consumable (Optional)",            type: "text", placeholder: "Leave blank for printable form" },
    ],
  },
  {
    id: "hallmarking_purchase_order",
    name: "Purchase Order",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "poNo",       label: "P.O NO. (Optional)",                  type: "text", placeholder: "Leave blank for printable form" },
      { id: "date",       label: "DATE (Optional)",                     type: "text", placeholder: "Leave blank for printable form" },
      { id: "vendor",     label: "VENDOR (Optional)",                   type: "text", placeholder: "Leave blank for printable form" },
      { id: "centreName", label: "Hallmarking Centre Name (Optional)",  type: "text", placeholder: "e.g. ABC Hallmarking Centre" },
    ],
  },
  {
    id: "hallmarking_qc_plan",
    name: "QC Plan",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "formatNo",  label: "FORMAT NO (Optional)",  type: "text", placeholder: "Default: F-1.0" },
      { id: "issueNo",   label: "Issue No. (Optional)",  type: "text", placeholder: "Leave blank for printable form" },
      { id: "issueDate", label: "Issue date (Optional)", type: "text", placeholder: "Leave blank for printable form" },
    ],
  },
  {
    id: "hallmarking_receipt_voucher",
    name: "Receipt Voucher & Invoice Cum Delivery Challan",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "receiptNo",    label: "Receipt No. (Optional)",             type: "text", placeholder: "Leave blank for printable form" },
      { id: "date",         label: "Date (Optional)",                    type: "text", placeholder: "Leave blank for printable form" },
      { id: "time",         label: "Time (Optional)",                    type: "text", placeholder: "Leave blank for printable form" },
      { id: "receivedFrom", label: "Received from M/s (Optional)",       type: "text", placeholder: "Leave blank for printable form" },
      { id: "bisLicenseNo", label: "BIS License No. (Optional)",         type: "text", placeholder: "Leave blank for printable form" },
      { id: "totalRows",    label: "Receipt Table Rows (Default: 10)",   type: "blank_rows", defaultRows: 10 },
      { id: "customerMs",   label: "Challan M/S (Optional)",             type: "text", placeholder: "Leave blank for printable form" },
      { id: "invoiceNo",    label: "Invoice No. (Optional)",             type: "text", placeholder: "Leave blank for printable form" },
      { id: "receiptDate",  label: "Receipt Date (Optional)",            type: "text", placeholder: "Leave blank for printable form" },
      { id: "centreName",   label: "Hallmarking Centre Name (Optional)", type: "text", placeholder: "e.g. ABC HALLMARKING CENTRE" },
    ],
  },
  {
    id: "hallmarking_records_of_sample_jewellery",
    name: "Records of Sample / Jewellery",
    serviceType: "hallmarking",
    folder: "Audit papers",
    subfolder: "Sample & Billing Records",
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
    id: "hallmarking_receipt_collection_voucher",
    name: "Receipt / Collection Voucher",
    serviceType: "hallmarking",
    folder: "Audit papers",
    subfolder: "Sample & Billing Records",
    fields: [
      { id: "lotNo",        label: "Lot No. (Optional)",                  type: "text", placeholder: "Leave blank for printable form" },
      { id: "receivedFrom", label: "Received from M/s (Optional)",        type: "text", placeholder: "Leave blank for printable form" },
      { id: "bisLicenseNo", label: "BIS Licence No. (Optional)",          type: "text", placeholder: "Leave blank for printable form" },
      { id: "dcNo",         label: "Your D.C. No. (Optional)",            type: "text", placeholder: "Leave blank for printable form" },
      { id: "receiptNo",    label: "Receipt No (Optional)",               type: "text", placeholder: "Leave blank for printable form" },
      { id: "jurisdiction", label: "Jurisdiction (Optional)",             type: "text", placeholder: "e.g. Haryana" },
      { id: "centreName",   label: "Hallmarking Centre Name (Optional)",  type: "text", placeholder: "e.g. ABC Hallmarking Centre" },
    ],
  },
  {
    id: "hallmarking_challan_debit_memo",
    name: "Invoice Cum Delivery Challan (Debit Memo)",
    serviceType: "hallmarking",
    folder: "Audit papers",
    subfolder: "Sample & Billing Records",
    fields: [
      { id: "customerMs", label: "M/s (Optional)",                     type: "text", placeholder: "Leave blank for printable form" },
      { id: "debitMemo",  label: "Debit Memo (Optional)",              type: "text", placeholder: "Leave blank for printable form" },
      { id: "dcNo",       label: "Your D.C No. (Optional)",            type: "text", placeholder: "Leave blank for printable form" },
      { id: "dcDate",     label: "D.C. Date (Optional)",               type: "text", placeholder: "Leave blank for printable form" },
      { id: "invoiceNo",  label: "Invoice No. (Optional)",             type: "text", placeholder: "Leave blank for printable form" },
      { id: "date",       label: "Date (Optional)",                    type: "text", placeholder: "Leave blank for printable form" },
      { id: "centreName", label: "Hallmarking Centre Name (Optional)", type: "text", placeholder: "e.g. ABC Hallmarking Centre" },
    ],
  },
  {
    id: "hallmarking_sample_envelope_test_report",
    name: "Sample Envelope / Test Report",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "jobCardNo",      label: "1. JOB CARD NO. (Optional)",          type: "text", placeholder: "Leave blank for printable form" },
      { id: "date",           label: "2. DATE (Optional)",                  type: "text", placeholder: "Leave blank for printable form" },
      { id: "description",    label: "3. DESCRIPTION (ITEMS) (Optional)",   type: "text", placeholder: "Leave blank for printable form" },
      { id: "code",           label: "4. CODE (Optional)",                  type: "text", placeholder: "Leave blank for printable form" },
      { id: "initialWeight",  label: "5. INITIAL WT OF SCRAPING (Optional)",type: "text", placeholder: "Leave blank for printable form" },
      { id: "finalWeight",    label: "6. FINAL WT. + BALANCE SAMPLE (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "fineness",       label: "7. FINENESS (Optional)",              type: "text", placeholder: "Leave blank for printable form" },
    ],
  },
  {
    id: "hallmarking_sampling_scrapping_method",
    name: "For Sampling by Scrapping Method (Annexure E)",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [],
  },
  {
    id: "hallmarking_stock_register_precious_metal",
    name: "Stock Register Format for Precious Metal",
    serviceType: "hallmarking",
    folder: "Audit papers",
    subfolder: "Stock & Order Registers",
    fields: [
      { id: "itemName",  label: "Name of the Item (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "totalRows", label: "Table Rows (Default: 20)",    type: "blank_rows", defaultRows: 20 },
    ],
  },
  {
    id: "hallmarking_customer_order_register",
    name: "Customer Order Register",
    serviceType: "hallmarking",
    folder: "Audit papers",
    subfolder: "Stock & Order Registers",
    fields: [
      { id: "totalRows", label: "Table Rows (Default: 20)", type: "blank_rows", defaultRows: 20 },
    ],
  },
  {
    id: "hallmarking_stock_register_nitric_acid",
    name: "Stock Register (Nitric Acid)",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "totalRows", label: "Table Rows (Default: 15)", type: "blank_rows", defaultRows: 15 },
    ],
  },
  {
    id: "hallmarking_supplier_evaluation_form",
    name: "Supplier Evaluation Form",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "date",         label: "Date (Optional)",                 type: "text", placeholder: "Leave blank for printable form" },
      { id: "supplierName", label: "Name of the Supplier (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "address",      label: "Address (Optional)",              type: "text", placeholder: "Leave blank for printable form" },
      { id: "item",         label: "Item (Optional)",                 type: "text", placeholder: "Leave blank for printable form" },
    ],
  },
  {
    id: "hallmarking_supplier_assessment",
    name: "Supplier Assessment",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "supplierName", label: "Supplier's Name (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "address",      label: "Address (Optional)",         type: "text", placeholder: "Leave blank for printable form" },
      { id: "date",         label: "Date (Optional)",            type: "text", placeholder: "Leave blank for printable form" },
    ],
  },
  {
    id: "hallmarking_test_report_assay_gold",
    name: "Test Report / Assay Report (Gold)",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "receiptDateReportNo", label: "Receipt Date / Report No. (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "assayingDate",        label: "Date of Assaying/Report (Optional)",   type: "text", placeholder: "Leave blank for printable form" },
      { id: "customerNameAddress", label: "Name & Address of Customer (Optional)",type: "text", placeholder: "Leave blank for printable form" },
      { id: "sampleDetails",       label: "Sample Details (Optional)",            type: "text", placeholder: "Leave blank for printable form" },
      { id: "sampleWeight",        label: "Sample Weight in gms (Optional)",      type: "text", placeholder: "Leave blank for printable form" },
      { id: "assayingMethod",      label: "Assaying Method Used (Optional)",      type: "text", placeholder: "Leave blank for printable form" },
    ],
  },
  {
    id: "hallmarking_training_record",
    name: "Training Record",
    serviceType: "hallmarking",
    folder: "Audit papers",
    subfolder: "Training",
    fields: [
      {
        id: "rows",
        label: "Custom Training Rows (Optional – defaults to standard 5 programs)",
        type: "table",
        columns: [
          { key: "training",      label: "TRAINING",                  type: "text", placeholder: "Training name" },
          { key: "employee",      label: "EMPL. NAME / DEPT.",        type: "text", placeholder: "Employee / Dept" },
          { key: "qualification", label: "EDUCATIONAL QUALIFICATION", type: "text", placeholder: "Qualification" },
          { key: "faculty",       label: "FACULTY",                   type: "text", placeholder: "Faculty name" },
          { key: "date",          label: "DATE OF TRAINING",          type: "text", placeholder: "Date" },
          { key: "providedBy",    label: "PROVIDED BY",               type: "text", placeholder: "Provider" },
          { key: "effectiveness", label: "EFFECTIVENESS OF TRAINING", type: "text", placeholder: "e.g. Satisfactory" },
        ],
      },
    ],
  },
  {
    id: "hallmarking_training_feedback_form",
    name: "Training Feedback Form",
    serviceType: "hallmarking",
    folder: "Audit papers",
    subfolder: "Training",
    fields: [
      { id: "date",        label: "DATE (Optional)",              type: "text", placeholder: "Leave blank for printable form" },
      { id: "topic",       label: "TOPIC OF TRAINING (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "facultyName", label: "NAME OF FACULTY (Optional)",   type: "text", placeholder: "Leave blank for printable form" },
      { id: "traineeName", label: "NAME OF TRAINEE (Optional)",   type: "text", placeholder: "Leave blank for printable form" },
    ],
  },
  {
    id: "hallmarking_undertaking_confidentiality",
    name: "Undertaking on Confidentiality",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "name",          label: "Name (I ...) (Optional)",         type: "text", placeholder: "Leave blank for printable form" },
      { id: "sonOf",         label: "S/o (Optional)",                  type: "text", placeholder: "Leave blank for printable form" },
      { id: "residentOf",    label: "R/o (Optional)",                  type: "text", placeholder: "Leave blank for printable form" },
      { id: "centreName",    label: "Hallmarking Centre Name (Optional)",    type: "text", placeholder: "Uses letterhead company name if blank" },
      { id: "centreAddress", label: "Hallmarking Centre Address (Optional)", type: "text", placeholder: "Uses letterhead address if blank" },
    ],
  },
  {
    id: "hallmarking_undertaking_jewellers",
    name: "Undertaking of Jewellers",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "jewellersName", label: "Jewellers Name (Optional)", type: "text", placeholder: "Leave blank for printable form" },
      { id: "address",       label: "Address (Optional)",        type: "text", placeholder: "Leave blank for printable form" },
      { id: "cmlNo",         label: "CML No. (Optional)",        type: "text", placeholder: "Leave blank for printable form" },
      { id: "validDate",     label: "Valid Date (Optional)",     type: "text", placeholder: "Leave blank for printable form" },
    ],
  },
  {
    id: "hallmarking_xrf_sheet_gold",
    name: "XRF Sheet (Gold)",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "totalRows", label: "Table Rows (Default: 21)", type: "blank_rows", defaultRows: 21 },
    ],
  },
  {
    id: "hallmarking_laser_marking_sheet",
    name: "Laser Marking Sheet",
    serviceType: "hallmarking",
    folder: "Audit papers",
    fields: [
      { id: "totalRows", label: "Table Rows (Default: 24)", type: "blank_rows", defaultRows: 24 },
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
