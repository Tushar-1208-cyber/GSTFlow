export type StageKey =
  | "ORDER_PLACED"
  | "DOCUMENTS_PENDING"
  | "DOCUMENT_VERIFICATION"
  | "PROFESSIONAL_ASSIGNED"
  | "APPLICATION_PREPARATION"
  | "APPLICATION_SUBMITTED"
  | "REGISTRATION_COMPLETED";

export type DemoStateKey =
  | "WAITING_FOR_DOCUMENTS"
  | "DOCUMENTS_UNDER_REVIEW"
  | "PROFESSIONAL_ASSIGNED"
  | "APPLICATION_SUBMITTED"
  | "COMPLETED"
  | "ACTION_REQUIRED";

export type DocumentKey =
  | "pan_card"
  | "aadhaar_card"
  | "address_proof"
  | "photograph"
  | "bank_proof";

export type DocumentStatus = "missing" | "uploaded" | "verified" | "flagged";

export interface OrderDocument {
  key: DocumentKey;
  label: string;
  description: string;
  status: DocumentStatus;
  fileName?: string;
  fileSize?: string;
  uploadedAt?: string;
  flagReason?: string;
}

export interface ProfessionalInfo {
  name: string;
  role: string;
  qualification: string;
  assignedAt: string;
}

export interface ProfessionalNote {
  id: string;
  author: string;
  message: string;
  createdAt: string;
  isActionRequired?: boolean;
}

export interface OrderNotification {
  id: string;
  orderId: string;
  title: string;
  message: string;
  timestamp: string;
  type: "info" | "success" | "warning" | "action";
  read: boolean;
}

export interface StageHistoryEntry {
  stage: StageKey;
  timestamp: string;
  note?: string;
}

export interface SupportMessage {
  id: string;
  message: string;
  createdAt: string;
}

export interface GSTOrder {
  orderId: string;
  createdAt: string;
  updatedAt: string;
  currentStage: StageKey;
  actionRequired: boolean;
  actionReason?: string;
  estimatedTurnaround: string;
  estimatedCompletionDate: string;
  servicePrice: number;
  businessInfo: {
    businessName: string;
    businessType: string;
    panNumber: string;
    state: string;
    businessAddress: string;
    email: string;
    phone: string;
  };
  applicantInfo: {
    fullName: string;
    email: string;
    phone: string;
    businessCategory: string;
  };
  documents: OrderDocument[];
  professional?: ProfessionalInfo;
  notes: ProfessionalNote[];
  notifications: OrderNotification[];
  stageHistory: StageHistoryEntry[];
  supportMessages?: SupportMessage[];
  acknowledgementRef?: string;
  sampleGstin?: string;
  completionDays?: number;
}

export interface GSTFlowConfig {
  servicePrice: number;
}

export interface WeeklyAnalyticsPoint {
  week: string;
  visitors: number;
  totalOrders: number;
  docsCompletedOrders: number;
  completedOrders: number;
  avgTurnaroundDays: number;
}
