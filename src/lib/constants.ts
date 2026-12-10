import { DocumentKey, StageKey } from "@/types/gst";

export const DEFAULT_SERVICE_PRICE = 1499;

export interface StageDefinition {
  key: StageKey;
  order: number;
  title: string;
  shortTitle: string;
  defaultDescription: string;
  whatHappensNext: string;
  waitingMessage: string;
}

export const STAGES: StageDefinition[] = [
  {
    key: "ORDER_PLACED",
    order: 1,
    title: "Order Placed",
    shortTitle: "Order Placed",
    defaultDescription:
      "Your GST registration order has been confirmed and a unique tracking reference has been generated.",
    whatHappensNext:
      "We verify your initial document checklist so our compliance team can begin review.",
    waitingMessage:
      "Your order is confirmed. Next, please ensure all required KYC and business documents are uploaded.",
  },
  {
    key: "DOCUMENTS_PENDING",
    order: 2,
    title: "Documents Pending",
    shortTitle: "Docs Pending",
    defaultDescription:
      "We are waiting for all required KYC and business address documents to be uploaded.",
    whatHappensNext:
      "Once all 5 required documents are uploaded, our team will start verification.",
    waitingMessage:
      "We have received your order. Please upload the remaining documents so our professional can begin verification.",
  },
  {
    key: "DOCUMENT_VERIFICATION",
    order: 3,
    title: "Document Verification",
    shortTitle: "Verification",
    defaultDescription:
      "Our verification team is checking clarity, PAN-Aadhaar consistency, and address proof validity.",
    whatHappensNext:
      "After verification passes, a qualified Chartered Accountant or GST Practitioner is assigned to your file.",
    waitingMessage:
      "Our team is reviewing your submitted documents. You will receive an update once verification is complete.",
  },
  {
    key: "PROFESSIONAL_ASSIGNED",
    order: 4,
    title: "Professional Assigned",
    shortTitle: "CA Assigned",
    defaultDescription:
      "A qualified GST professional has been assigned to review your business details and HSN/SAC codes.",
    whatHappensNext:
      "Your assigned professional will prepare the GST REG-01 application draft.",
    waitingMessage:
      "Your application has been assigned to a qualified professional. They are now reviewing your details.",
  },
  {
    key: "APPLICATION_PREPARATION",
    order: 5,
    title: "Application Preparation",
    shortTitle: "Preparation",
    defaultDescription:
      "Your assigned professional is compiling your GST REG-01 filing, business activity codes, and signatory details.",
    whatHappensNext:
      "Once prepared and validated, the application is submitted on the GST portal.",
    waitingMessage:
      "Your qualified professional is preparing your GST REG-01 filing package for submission.",
  },
  {
    key: "APPLICATION_SUBMITTED",
    order: 6,
    title: "Application Submitted",
    shortTitle: "Submitted",
    defaultDescription:
      "Your GST registration application has been filed on the portal and an Application Reference Number (ARN) is recorded.",
    whatHappensNext:
      "The application is subject to government portal review and Aadhaar/officer verification.",
    waitingMessage:
      "Your application has been submitted. We will notify you when an update is available.",
  },
  {
    key: "REGISTRATION_COMPLETED",
    order: 7,
    title: "Registration Completed",
    shortTitle: "Completed",
    defaultDescription:
      "GST registration has been completed and your illustrative sample GSTIN & registration summary are ready.",
    whatHappensNext:
      "You can download the sample registration certificate and begin invoicing.",
    waitingMessage:
      "Your GST registration process is complete. You can download your sample certificate below.",
  },
];

export const STAGE_INDEX_MAP: Record<StageKey, number> = STAGES.reduce(
  (acc, stage, idx) => {
    acc[stage.key] = idx;
    return acc;
  },
  {} as Record<StageKey, number>
);

export const REQUIRED_DOCUMENTS: Array<{
  key: DocumentKey;
  label: string;
  description: string;
}> = [
  {
    key: "pan_card",
    label: "PAN Card",
    description: "Clear copy of business/proprietor PAN card (PDF, JPG, or PNG).",
  },
  {
    key: "aadhaar_card",
    label: "Aadhaar Card",
    description: "Authorized signatory Aadhaar card for e-KYC verification.",
  },
  {
    key: "address_proof",
    label: "Business Address Proof",
    description: "Electricity bill, rent agreement, or property tax receipt (< 2 months old).",
  },
  {
    key: "photograph",
    label: "Passport Photograph",
    description: "Recent passport-size photograph of the primary applicant.",
  },
  {
    key: "bank_proof",
    label: "Bank Account Proof",
    description: "Cancelled cheque, bank statement, or passbook first page.",
  },
];

export const BUSINESS_TYPES = [
  "Sole Proprietorship",
  "Partnership Firm",
  "Limited Liability Partnership (LLP)",
  "Private Limited Company",
  "One Person Company (OPC)",
];

export const BUSINESS_CATEGORIES = [
  "E-Commerce & Online Retail",
  "IT & Software Consulting",
  "Wholesale & Distribution",
  "Manufacturing",
  "Professional & Creative Services",
  "Food, Hospitality & Retail",
];

export const INDIAN_STATES = [
  "Maharashtra",
  "Karnataka",
  "Delhi",
  "Tamil Nadu",
  "Gujarat",
  "Telangana",
  "Uttar Pradesh",
  "West Bengal",
  "Rajasthan",
  "Kerala",
];

export const PROFESSIONALS_POOL = [
  {
    name: "CA Priya Nair",
    role: "Senior GST Compliance Specialist",
    qualification: "Chartered Accountant (ICAI)",
  },
  {
    name: "CA Rohan Kulkarni",
    role: "Indirect Tax & GST Advisor",
    qualification: "Chartered Accountant (ICAI)",
  },
  {
    name: "Adv. Meera Krishnan",
    role: "Licensed GST Practitioner",
    qualification: "GSTP & Tax Counsel",
  },
];
