import {
  DEFAULT_SERVICE_PRICE,
  PROFESSIONALS_POOL,
  REQUIRED_DOCUMENTS,
  STAGE_INDEX_MAP,
  STAGES,
} from "@/lib/constants";
import {
  DemoStateKey,
  DocumentKey,
  GSTOrder,
  OrderDocument,
  OrderNotification,
  StageHistoryEntry,
  StageKey,
  WeeklyAnalyticsPoint,
} from "@/types/gst";

function makeDocs(
  overrides: Partial<Record<DocumentKey, Partial<OrderDocument>>>
): OrderDocument[] {
  return REQUIRED_DOCUMENTS.map((doc) => {
    const custom = overrides[doc.key];
    return {
      key: doc.key,
      label: doc.label,
      description: doc.description,
      status: custom?.status ?? "uploaded",
      fileName: custom?.fileName,
      fileSize: custom?.fileSize,
      uploadedAt: custom?.uploadedAt,
      flagReason: custom?.flagReason,
    };
  });
}

export const INITIAL_DEMO_ORDERS: GSTOrder[] = [
  {
    orderId: "GST-2027-001",
    createdAt: "2026-12-09T10:15:00.000Z",
    updatedAt: "2026-12-09T10:22:00.000Z",
    currentStage: "DOCUMENTS_PENDING",
    actionRequired: true,
    actionReason:
      "2 required documents are still pending upload: Business Address Proof and Bank Account Proof.",
    estimatedTurnaround: "5–8 business days (illustrative, subject to document completeness & portal review)",
    estimatedCompletionDate: "Dec 18, 2026 (Estimate)",
    servicePrice: DEFAULT_SERVICE_PRICE,
    businessInfo: {
      businessName: "Verve Craft Studio",
      businessType: "Sole Proprietorship",
      panNumber: "ABCDE1234F",
      state: "Karnataka",
      businessAddress: "42, 12th Main Road, Indiranagar, Bengaluru 560038",
      email: "ananya@vervecraft.example",
      phone: "+91 98450 11223",
    },
    applicantInfo: {
      fullName: "Ananya Deshmukh",
      email: "ananya@vervecraft.example",
      phone: "+91 98450 11223",
      businessCategory: "E-Commerce & Online Retail",
    },
    documents: makeDocs({
      pan_card: {
        status: "uploaded",
        fileName: "ananya_pan_card.pdf",
        fileSize: "412 KB",
        uploadedAt: "2026-12-09T10:18:00.000Z",
      },
      aadhaar_card: {
        status: "uploaded",
        fileName: "ananya_aadhaar_masked.pdf",
        fileSize: "528 KB",
        uploadedAt: "2026-12-09T10:19:00.000Z",
      },
      address_proof: {
        status: "missing",
      },
      photograph: {
        status: "uploaded",
        fileName: "ananya_passport_photo.jpg",
        fileSize: "194 KB",
        uploadedAt: "2026-12-09T10:20:00.000Z",
      },
      bank_proof: {
        status: "missing",
      },
    }),
    notes: [
      {
        id: "note-001-1",
        author: "GSTFlow Onboarding Team",
        message:
          "Order confirmed! Please upload your Business Address Proof and Bank Account Proof so we can begin document verification.",
        createdAt: "2026-12-09T10:22:00.000Z",
        isActionRequired: true,
      },
    ],
    notifications: [
      {
        id: "notif-001-1",
        orderId: "GST-2027-001",
        title: "Order Confirmed",
        message:
          "Your GST registration order GST-2027-001 has been placed successfully.",
        timestamp: "2026-12-09T10:15:00.000Z",
        type: "success",
        read: true,
      },
      {
        id: "notif-001-2",
        orderId: "GST-2027-001",
        title: "2 Documents Pending",
        message:
          "Please upload Business Address Proof and Bank Account Proof to proceed with verification.",
        timestamp: "2026-12-09T10:22:00.000Z",
        type: "action",
        read: false,
      },
    ],
    stageHistory: [
      {
        stage: "ORDER_PLACED",
        timestamp: "2026-12-09T10:15:00.000Z",
        note: "Order reference GST-2027-001 generated.",
      },
      {
        stage: "DOCUMENTS_PENDING",
        timestamp: "2026-12-09T10:20:00.000Z",
        note: "3 of 5 documents uploaded. Waiting for remaining 2 documents.",
      },
    ],
  },
  {
    orderId: "GST-2027-002",
    createdAt: "2026-12-08T09:00:00.000Z",
    updatedAt: "2026-12-09T11:30:00.000Z",
    currentStage: "DOCUMENT_VERIFICATION",
    actionRequired: false,
    estimatedTurnaround: "5–7 business days (illustrative, subject to portal review)",
    estimatedCompletionDate: "Dec 16, 2026 (Estimate)",
    servicePrice: DEFAULT_SERVICE_PRICE,
    businessInfo: {
      businessName: "Kinetix Cloud Labs",
      businessType: "Limited Liability Partnership (LLP)",
      panNumber: "AABFK9921L",
      state: "Maharashtra",
      businessAddress: "Unit 304, Peninsula Corporate Park, Lower Parel, Mumbai 400013",
      email: "siddharth@kinetixlabs.example",
      phone: "+91 98201 44556",
    },
    applicantInfo: {
      fullName: "Siddharth Mehta",
      email: "siddharth@kinetixlabs.example",
      phone: "+91 98201 44556",
      businessCategory: "IT & Software Consulting",
    },
    documents: makeDocs({
      pan_card: {
        status: "verified",
        fileName: "kinetix_llp_pan.pdf",
        fileSize: "380 KB",
        uploadedAt: "2026-12-08T09:10:00.000Z",
      },
      aadhaar_card: {
        status: "verified",
        fileName: "siddharth_aadhaar.pdf",
        fileSize: "495 KB",
        uploadedAt: "2026-12-08T09:12:00.000Z",
      },
      address_proof: {
        status: "uploaded",
        fileName: "lower_parel_lease_agreement.pdf",
        fileSize: "1.4 MB",
        uploadedAt: "2026-12-08T09:15:00.000Z",
      },
      photograph: {
        status: "verified",
        fileName: "siddharth_photo.jpg",
        fileSize: "210 KB",
        uploadedAt: "2026-12-08T09:16:00.000Z",
      },
      bank_proof: {
        status: "uploaded",
        fileName: "hdfc_cancelled_cheque.png",
        fileSize: "620 KB",
        uploadedAt: "2026-12-08T09:18:00.000Z",
      },
    }),
    notes: [
      {
        id: "note-002-1",
        author: "Compliance Verification Desk",
        message:
          "All 5 documents received. PAN, Aadhaar, and photograph verified; currently validating lease agreement and cancelled cheque.",
        createdAt: "2026-12-09T11:30:00.000Z",
      },
    ],
    notifications: [
      {
        id: "notif-002-1",
        orderId: "GST-2027-002",
        title: "All Documents Received",
        message: "Thank you for uploading all 5 required documents.",
        timestamp: "2026-12-08T09:18:00.000Z",
        type: "success",
        read: true,
      },
      {
        id: "notif-002-2",
        orderId: "GST-2027-002",
        title: "Document Verification in Progress",
        message:
          "Our team is reviewing your submitted documents. You will receive an update once verification is complete.",
        timestamp: "2026-12-09T11:30:00.000Z",
        type: "info",
        read: false,
      },
    ],
    stageHistory: [
      {
        stage: "ORDER_PLACED",
        timestamp: "2026-12-08T09:00:00.000Z",
      },
      {
        stage: "DOCUMENTS_PENDING",
        timestamp: "2026-12-08T09:18:00.000Z",
        note: "All 5 documents uploaded.",
      },
      {
        stage: "DOCUMENT_VERIFICATION",
        timestamp: "2026-12-09T11:30:00.000Z",
        note: "3 of 5 documents verified, 2 under final check.",
      },
    ],
  },
  {
    orderId: "GST-2027-003",
    createdAt: "2026-12-06T14:20:00.000Z",
    updatedAt: "2026-12-08T16:45:00.000Z",
    currentStage: "PROFESSIONAL_ASSIGNED",
    actionRequired: false,
    estimatedTurnaround: "4–6 business days (illustrative, subject to portal review)",
    estimatedCompletionDate: "Dec 14, 2026 (Estimate)",
    servicePrice: DEFAULT_SERVICE_PRICE,
    businessInfo: {
      businessName: "Aarav Spice & Naturals",
      businessType: "Partnership Firm",
      panNumber: "AAFFA4520Q",
      state: "Gujarat",
      businessAddress: "Plot 18, GIDC Estate, Vatva, Ahmedabad 382445",
      email: "vikram@aaravspice.example",
      phone: "+91 98980 77889",
    },
    applicantInfo: {
      fullName: "Vikram Patel",
      email: "vikram@aaravspice.example",
      phone: "+91 98980 77889",
      businessCategory: "Wholesale & Distribution",
    },
    documents: makeDocs({
      pan_card: { status: "verified", fileName: "firm_pan.pdf", fileSize: "340 KB", uploadedAt: "2026-12-06T14:25:00.000Z" },
      aadhaar_card: { status: "verified", fileName: "vikram_aadhaar.pdf", fileSize: "410 KB", uploadedAt: "2026-12-06T14:26:00.000Z" },
      address_proof: { status: "verified", fileName: "gidc_electricity_bill.pdf", fileSize: "780 KB", uploadedAt: "2026-12-06T14:28:00.000Z" },
      photograph: { status: "verified", fileName: "vikram_photo.jpg", fileSize: "185 KB", uploadedAt: "2026-12-06T14:29:00.000Z" },
      bank_proof: { status: "verified", fileName: "icici_statement.pdf", fileSize: "510 KB", uploadedAt: "2026-12-06T14:30:00.000Z" },
    }),
    professional: {
      ...PROFESSIONALS_POOL[0],
      assignedAt: "2026-12-08T16:45:00.000Z",
    },
    notes: [
      {
        id: "note-003-1",
        author: "CA Priya Nair",
        message:
          "All 5 documents verified cleanly. I am mapping your HSN codes for spice wholesale and preparing the GST REG-01 draft.",
        createdAt: "2026-12-08T16:45:00.000Z",
      },
    ],
    notifications: [
      {
        id: "notif-003-1",
        orderId: "GST-2027-003",
        title: "Documents Verified",
        message: "All 5 documents passed verification.",
        timestamp: "2026-12-08T10:00:00.000Z",
        type: "success",
        read: true,
      },
      {
        id: "notif-003-2",
        orderId: "GST-2027-003",
        title: "Qualified Professional Assigned",
        message:
          "CA Priya Nair (Senior GST Compliance Specialist) has been assigned to your application.",
        timestamp: "2026-12-08T16:45:00.000Z",
        type: "info",
        read: false,
      },
    ],
    stageHistory: [
      { stage: "ORDER_PLACED", timestamp: "2026-12-06T14:20:00.000Z" },
      { stage: "DOCUMENTS_PENDING", timestamp: "2026-12-06T14:30:00.000Z" },
      { stage: "DOCUMENT_VERIFICATION", timestamp: "2026-12-08T10:00:00.000Z" },
      {
        stage: "PROFESSIONAL_ASSIGNED",
        timestamp: "2026-12-08T16:45:00.000Z",
        note: "Assigned to CA Priya Nair.",
      },
    ],
  },
  {
    orderId: "GST-2027-004",
    createdAt: "2026-12-03T11:00:00.000Z",
    updatedAt: "2026-12-07T17:10:00.000Z",
    currentStage: "APPLICATION_SUBMITTED",
    actionRequired: false,
    estimatedTurnaround: "3–5 business days remaining (subject to government portal processing)",
    estimatedCompletionDate: "Dec 13, 2026 (Estimate)",
    servicePrice: DEFAULT_SERVICE_PRICE,
    acknowledgementRef: "AA270127048291K",
    businessInfo: {
      businessName: "NorthStar Precision Works",
      businessType: "Private Limited Company",
      panNumber: "AAECN7741M",
      state: "Tamil Nadu",
      businessAddress: "No. 19, Guindy Industrial Estate, Chennai 600032",
      email: "kavita@northstarworks.example",
      phone: "+91 98400 33445",
    },
    applicantInfo: {
      fullName: "Kavita Sundaram",
      email: "kavita@northstarworks.example",
      phone: "+91 98400 33445",
      businessCategory: "Manufacturing",
    },
    documents: makeDocs({
      pan_card: { status: "verified", fileName: "company_pan.pdf", fileSize: "390 KB", uploadedAt: "2026-12-03T11:10:00.000Z" },
      aadhaar_card: { status: "verified", fileName: "director_aadhaar.pdf", fileSize: "430 KB", uploadedAt: "2026-12-03T11:11:00.000Z" },
      address_proof: { status: "verified", fileName: "guindy_eb_bill.pdf", fileSize: "820 KB", uploadedAt: "2026-12-03T11:12:00.000Z" },
      photograph: { status: "verified", fileName: "kavita_photo.jpg", fileSize: "175 KB", uploadedAt: "2026-12-03T11:13:00.000Z" },
      bank_proof: { status: "verified", fileName: "sbi_cheque.png", fileSize: "540 KB", uploadedAt: "2026-12-03T11:14:00.000Z" },
    }),
    professional: {
      ...PROFESSIONALS_POOL[1],
      assignedAt: "2026-12-05T10:00:00.000Z",
    },
    notes: [
      {
        id: "note-004-1",
        author: "CA Rohan Kulkarni",
        message:
          "GST REG-01 submitted successfully on the GST portal. Acknowledgement Reference Number (ARN): AA270127048291K. Awaiting officer processing.",
        createdAt: "2026-12-07T17:10:00.000Z",
      },
    ],
    notifications: [
      {
        id: "notif-004-1",
        orderId: "GST-2027-004",
        title: "Application Submitted (ARN Generated)",
        message:
          "Your application has been submitted with reference AA270127048291K. We will notify you when an update is available.",
        timestamp: "2026-12-07T17:10:00.000Z",
        type: "success",
        read: false,
      },
    ],
    stageHistory: [
      { stage: "ORDER_PLACED", timestamp: "2026-12-03T11:00:00.000Z" },
      { stage: "DOCUMENTS_PENDING", timestamp: "2026-12-03T11:14:00.000Z" },
      { stage: "DOCUMENT_VERIFICATION", timestamp: "2026-12-04T15:00:00.000Z" },
      { stage: "PROFESSIONAL_ASSIGNED", timestamp: "2026-12-05T10:00:00.000Z" },
      { stage: "APPLICATION_PREPARATION", timestamp: "2026-12-06T12:30:00.000Z" },
      {
        stage: "APPLICATION_SUBMITTED",
        timestamp: "2026-12-07T17:10:00.000Z",
        note: "ARN: AA270127048291K",
      },
    ],
  },
  {
    orderId: "GST-2027-005",
    createdAt: "2026-11-28T09:30:00.000Z",
    updatedAt: "2026-12-04T14:00:00.000Z",
    currentStage: "REGISTRATION_COMPLETED",
    actionRequired: false,
    estimatedTurnaround: "Completed in 6 days",
    estimatedCompletionDate: "Completed on Dec 04, 2026",
    servicePrice: DEFAULT_SERVICE_PRICE,
    acknowledgementRef: "AA070126991844P",
    sampleGstin: "07AABCB4829K1Z5",
    completionDays: 6,
    businessInfo: {
      businessName: "Banyan Leaf Roasters",
      businessType: "One Person Company (OPC)",
      panNumber: "AABCB4829K",
      state: "Delhi",
      businessAddress: "G-14, Hauz Khas Market, New Delhi 110016",
      email: "rohan.b@banyanroasters.example",
      phone: "+91 98111 22334",
    },
    applicantInfo: {
      fullName: "Rohan Bhatia",
      email: "rohan.b@banyanroasters.example",
      phone: "+91 98111 22334",
      businessCategory: "Food, Hospitality & Retail",
    },
    documents: makeDocs({
      pan_card: { status: "verified", fileName: "banyan_pan.pdf", fileSize: "350 KB", uploadedAt: "2026-11-28T09:35:00.000Z" },
      aadhaar_card: { status: "verified", fileName: "rohan_aadhaar.pdf", fileSize: "415 KB", uploadedAt: "2026-11-28T09:36:00.000Z" },
      address_proof: { status: "verified", fileName: "hauzkhas_rent_noc.pdf", fileSize: "920 KB", uploadedAt: "2026-11-28T09:38:00.000Z" },
      photograph: { status: "verified", fileName: "rohan_photo.jpg", fileSize: "190 KB", uploadedAt: "2026-11-28T09:39:00.000Z" },
      bank_proof: { status: "verified", fileName: "kotak_cheque.png", fileSize: "480 KB", uploadedAt: "2026-11-28T09:40:00.000Z" },
    }),
    professional: {
      ...PROFESSIONALS_POOL[2],
      assignedAt: "2026-11-29T11:00:00.000Z",
    },
    notes: [
      {
        id: "note-005-1",
        author: "Adv. Meera Krishnan",
        message:
          "Registration completed! Your sample demo GSTIN (07AABCB4829K1Z5) and illustrative certificate summary are ready to download.",
        createdAt: "2026-12-04T14:00:00.000Z",
      },
    ],
    notifications: [
      {
        id: "notif-005-1",
        orderId: "GST-2027-005",
        title: "GST Registration Completed",
        message:
          "Your GST registration is complete. Download your sample demo certificate from the tracking page.",
        timestamp: "2026-12-04T14:00:00.000Z",
        type: "success",
        read: false,
      },
    ],
    stageHistory: [
      { stage: "ORDER_PLACED", timestamp: "2026-11-28T09:30:00.000Z" },
      { stage: "DOCUMENTS_PENDING", timestamp: "2026-11-28T09:40:00.000Z" },
      { stage: "DOCUMENT_VERIFICATION", timestamp: "2026-11-29T09:00:00.000Z" },
      { stage: "PROFESSIONAL_ASSIGNED", timestamp: "2026-11-29T11:00:00.000Z" },
      { stage: "APPLICATION_PREPARATION", timestamp: "2026-11-30T15:00:00.000Z" },
      { stage: "APPLICATION_SUBMITTED", timestamp: "2026-12-01T12:00:00.000Z" },
      {
        stage: "REGISTRATION_COMPLETED",
        timestamp: "2026-12-04T14:00:00.000Z",
        note: "Sample GSTIN: 07AABCB4829K1Z5",
      },
    ],
  },
];

export const ILLUSTRATIVE_WEEKLY_ANALYTICS: WeeklyAnalyticsPoint[] = [
  {
    week: "Week 1",
    visitors: 420,
    totalOrders: 18,
    docsCompletedOrders: 11,
    completedOrders: 8,
    avgTurnaroundDays: 7.4,
  },
  {
    week: "Week 2",
    visitors: 540,
    totalOrders: 27,
    docsCompletedOrders: 19,
    completedOrders: 14,
    avgTurnaroundDays: 6.8,
  },
  {
    week: "Week 3",
    visitors: 680,
    totalOrders: 38,
    docsCompletedOrders: 30,
    completedOrders: 24,
    avgTurnaroundDays: 6.1,
  },
  {
    week: "Week 4",
    visitors: 810,
    totalOrders: 49,
    docsCompletedOrders: 41,
    completedOrders: 33,
    avgTurnaroundDays: 5.4,
  },
];

export function getProgressPercentage(stage: StageKey): number {
  const idx = STAGE_INDEX_MAP[stage] ?? 0;
  return Math.round(((idx + 1) / STAGES.length) * 100);
}

export function upsertStageHistory(
  history: StageHistoryEntry[],
  stage: StageKey,
  timestamp: string,
  note?: string
): StageHistoryEntry[] {
  const idx = history.findIndex((entry) => entry.stage === stage);
  if (idx >= 0) {
    const next = [...history];
    next[idx] = {
      ...next[idx],
      timestamp,
      note: note ?? next[idx].note,
    };
    return next;
  }
  return [...history, { stage, timestamp, note }];
}

function buildStageHistoryUpTo(
  targetStage: StageKey,
  existingHistory: StageHistoryEntry[],
  now: string
): StageHistoryEntry[] {
  const targetIdx = STAGE_INDEX_MAP[targetStage] ?? 0;
  const result: StageHistoryEntry[] = [];
  for (let i = 0; i <= targetIdx; i++) {
    const stageKey = STAGES[i].key;
    const existing = existingHistory.find((h) => h.stage === stageKey);
    result.push(
      existing ?? {
        stage: stageKey,
        timestamp: now,
        note: `Updated in Demo Mode.`,
      }
    );
  }
  return result;
}

function prependDemoNotification(
  existing: OrderNotification[],
  orderId: string,
  title: string,
  message: string,
  type: OrderNotification["type"],
  timestamp: string
): OrderNotification[] {
  if (existing[0]?.title === title && existing[0]?.message === message) {
    return existing;
  }
  return [
    {
      id: `notif-demo-${Date.now()}`,
      orderId,
      title,
      message,
      timestamp,
      type,
      read: false,
    },
    ...existing,
  ];
}

export function applyDemoStateToOrder(
  order: GSTOrder,
  demoState: DemoStateKey
): GSTOrder {
  const now = new Date().toISOString();
  const baseDocs = [...order.documents];

  switch (demoState) {
    case "WAITING_FOR_DOCUMENTS": {
      const updatedDocs: OrderDocument[] = baseDocs.map((d, i) =>
        i >= 3
          ? { ...d, status: "missing", fileName: undefined, fileSize: undefined, flagReason: undefined }
          : {
              ...d,
              status: "uploaded",
              fileName: d.fileName || `${d.key}_demo.pdf`,
              fileSize: d.fileSize || "420 KB",
              uploadedAt: d.uploadedAt || now,
              flagReason: undefined,
            }
      );
      return {
        ...order,
        currentStage: "DOCUMENTS_PENDING",
        actionRequired: true,
        actionReason:
          "2 required documents are pending upload so our team can begin verification.",
        documents: updatedDocs,
        stageHistory: buildStageHistoryUpTo("DOCUMENTS_PENDING", order.stageHistory, now),
        notifications: prependDemoNotification(
          order.notifications,
          order.orderId,
          "Documents Pending Upload",
          "We have received your order. Please upload the remaining documents so our professional can begin verification.",
          "action",
          now
        ),
        updatedAt: now,
      };
    }

    case "DOCUMENTS_UNDER_REVIEW": {
      const updatedDocs: OrderDocument[] = baseDocs.map((d, i) => ({
        ...d,
        status: i < 3 ? "verified" : "uploaded",
        fileName: d.fileName || `${d.key}_demo.pdf`,
        fileSize: d.fileSize || "440 KB",
        uploadedAt: d.uploadedAt || now,
        flagReason: undefined,
      }));
      return {
        ...order,
        currentStage: "DOCUMENT_VERIFICATION",
        actionRequired: false,
        actionReason: undefined,
        documents: updatedDocs,
        stageHistory: buildStageHistoryUpTo("DOCUMENT_VERIFICATION", order.stageHistory, now),
        notifications: prependDemoNotification(
          order.notifications,
          order.orderId,
          "Document Verification in Progress",
          "Our team is reviewing your submitted documents. You will receive an update once verification is complete.",
          "info",
          now
        ),
        updatedAt: now,
      };
    }

    case "PROFESSIONAL_ASSIGNED": {
      const updatedDocs: OrderDocument[] = baseDocs.map((d) => ({
        ...d,
        status: "verified",
        fileName: d.fileName || `${d.key}_verified.pdf`,
        fileSize: d.fileSize || "450 KB",
        uploadedAt: d.uploadedAt || now,
        flagReason: undefined,
      }));
      const prof = order.professional ?? {
        ...PROFESSIONALS_POOL[0],
        assignedAt: now,
      };
      return {
        ...order,
        currentStage: "PROFESSIONAL_ASSIGNED",
        actionRequired: false,
        actionReason: undefined,
        documents: updatedDocs,
        professional: prof,
        stageHistory: buildStageHistoryUpTo("PROFESSIONAL_ASSIGNED", order.stageHistory, now),
        notifications: prependDemoNotification(
          order.notifications,
          order.orderId,
          "Qualified Professional Assigned",
          `${prof.name} (${prof.role}) has been assigned to your application.`,
          "info",
          now
        ),
        updatedAt: now,
      };
    }

    case "APPLICATION_SUBMITTED": {
      const updatedDocs: OrderDocument[] = baseDocs.map((d) => ({
        ...d,
        status: "verified",
        fileName: d.fileName || `${d.key}_verified.pdf`,
        fileSize: d.fileSize || "450 KB",
        uploadedAt: d.uploadedAt || now,
        flagReason: undefined,
      }));
      const ackRef = order.acknowledgementRef || "AA270127048291K";
      return {
        ...order,
        currentStage: "APPLICATION_SUBMITTED",
        actionRequired: false,
        actionReason: undefined,
        documents: updatedDocs,
        professional: order.professional ?? {
          ...PROFESSIONALS_POOL[1],
          assignedAt: now,
        },
        acknowledgementRef: ackRef,
        stageHistory: buildStageHistoryUpTo("APPLICATION_SUBMITTED", order.stageHistory, now),
        notifications: prependDemoNotification(
          order.notifications,
          order.orderId,
          "Application Submitted",
          `Your application has been submitted (Ref: ${ackRef}). We will notify you when an update is available.`,
          "success",
          now
        ),
        updatedAt: now,
      };
    }

    case "COMPLETED": {
      const updatedDocs: OrderDocument[] = baseDocs.map((d) => ({
        ...d,
        status: "verified",
        fileName: d.fileName || `${d.key}_verified.pdf`,
        fileSize: d.fileSize || "450 KB",
        uploadedAt: d.uploadedAt || now,
        flagReason: undefined,
      }));
      return {
        ...order,
        currentStage: "REGISTRATION_COMPLETED",
        actionRequired: false,
        actionReason: undefined,
        documents: updatedDocs,
        professional: order.professional ?? {
          ...PROFESSIONALS_POOL[2],
          assignedAt: now,
        },
        acknowledgementRef: order.acknowledgementRef || "AA070126991844P",
        sampleGstin: order.sampleGstin || "27AABCU9603R1ZM",
        completionDays: order.completionDays || 6,
        stageHistory: buildStageHistoryUpTo("REGISTRATION_COMPLETED", order.stageHistory, now),
        notifications: prependDemoNotification(
          order.notifications,
          order.orderId,
          "Registration Completed (Demo)",
          "Your GST registration is complete. Download your illustrative sample certificate from the tracking page.",
          "success",
          now
        ),
        updatedAt: now,
      };
    }

    case "ACTION_REQUIRED": {
      const updatedDocs: OrderDocument[] = baseDocs.map((d) =>
        d.key === "address_proof"
          ? {
              ...d,
              status: "flagged",
              fileName: d.fileName || "blurry_utility_bill.pdf",
              fileSize: d.fileSize || "310 KB",
              uploadedAt: d.uploadedAt || now,
              flagReason:
                "Address on utility bill is partially cropped and older than 2 months. Please re-upload a clear copy.",
            }
          : {
              ...d,
              status: "verified",
              fileName: d.fileName || `${d.key}_verified.pdf`,
              fileSize: d.fileSize || "420 KB",
              uploadedAt: d.uploadedAt || now,
              flagReason: undefined,
            }
      );
      return {
        ...order,
        currentStage: "DOCUMENT_VERIFICATION",
        actionRequired: true,
        actionReason:
          "Action Required: Business Address Proof was flagged during verification. Please re-upload a clear, recent copy.",
        documents: updatedDocs,
        stageHistory: buildStageHistoryUpTo("DOCUMENT_VERIFICATION", order.stageHistory, now),
        notifications: prependDemoNotification(
          order.notifications,
          order.orderId,
          "Action Required: Address Proof Flagged",
          "Your Business Address Proof was flagged during verification. Please re-upload a clear copy.",
          "action",
          now
        ),
        updatedAt: now,
      };
    }
  }
}

export function getDemoStateFromOrder(order: GSTOrder): DemoStateKey {
  if (order.actionRequired && order.documents.some((d) => d.status === "flagged")) {
    return "ACTION_REQUIRED";
  }
  switch (order.currentStage) {
    case "ORDER_PLACED":
    case "DOCUMENTS_PENDING":
      return "WAITING_FOR_DOCUMENTS";
    case "DOCUMENT_VERIFICATION":
      return "DOCUMENTS_UNDER_REVIEW";
    case "PROFESSIONAL_ASSIGNED":
    case "APPLICATION_PREPARATION":
      return "PROFESSIONAL_ASSIGNED";
    case "APPLICATION_SUBMITTED":
      return "APPLICATION_SUBMITTED";
    case "REGISTRATION_COMPLETED":
      return "COMPLETED";
  }
}
