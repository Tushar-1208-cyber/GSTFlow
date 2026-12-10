"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  DEFAULT_SERVICE_PRICE,
  PROFESSIONALS_POOL,
  REQUIRED_DOCUMENTS,
  STAGE_INDEX_MAP,
} from "@/lib/constants";
import {
  applyDemoStateToOrder,
  INITIAL_DEMO_ORDERS,
  upsertStageHistory,
} from "@/lib/demo-data";
import {
  loadActiveOrderId,
  loadConfigFromStorage,
  loadOrdersFromStorage,
  resetAllDemoStorage,
  saveActiveOrderId,
  saveConfigToStorage,
  saveOrdersToStorage,
} from "@/lib/storage";
import {
  DemoStateKey,
  DocumentKey,
  DocumentStatus,
  GSTFlowConfig,
  GSTOrder,
  OrderDocument,
  StageKey,
} from "@/types/gst";

interface NewOrderInput {
  businessInfo: GSTOrder["businessInfo"];
  applicantInfo: GSTOrder["applicantInfo"];
  documents: OrderDocument[];
}

export interface StageTransitionResult {
  ok: boolean;
  error?: string;
}

interface GSTFlowContextValue {
  orders: GSTOrder[];
  config: GSTFlowConfig;
  activeOrderId: string;
  isHydrated: boolean;
  setActiveOrderId: (orderId: string) => void;
  updateServicePrice: (price: number) => void;
  getOrderById: (orderId: string) => GSTOrder | undefined;
  createOrder: (input: NewOrderInput) => GSTOrder;
  uploadOrderDocument: (
    orderId: string,
    docKey: DocumentKey,
    fileName: string,
    fileSize: string
  ) => void;
  setDemoState: (orderId: string, demoState: DemoStateKey) => void;
  updateDocumentStatus: (
    orderId: string,
    docKey: DocumentKey,
    status: DocumentStatus,
    flagReason?: string
  ) => void;
  assignProfessional: (
    orderId: string,
    professionalIndex: number
  ) => void;
  advanceOrderStage: (
    orderId: string,
    nextStage: StageKey
  ) => StageTransitionResult;
  addProfessionalNote: (
    orderId: string,
    author: string,
    message: string,
    isActionRequired?: boolean
  ) => void;
  addSupportMessage: (orderId: string, message: string) => void;
  updateEstimatedTurnaround: (
    orderId: string,
    turnaround: string,
    completionDate: string
  ) => void;
  markNotificationRead: (orderId: string, notificationId: string) => void;
  resetDemoData: () => void;
}

const GSTFlowContext = createContext<GSTFlowContextValue | null>(null);

export function validateStageTransition(
  order: GSTOrder,
  nextStage: StageKey
): StageTransitionResult {
  const currentIdx = STAGE_INDEX_MAP[order.currentStage] ?? 0;
  const nextIdx = STAGE_INDEX_MAP[nextStage] ?? 0;

  if (
    order.currentStage === "REGISTRATION_COMPLETED" &&
    nextIdx < currentIdx
  ) {
    return {
      ok: false,
      error: "Completed registrations cannot be moved backwards.",
    };
  }

  const hasMissingDocs = order.documents.some((d) => d.status === "missing");
  const hasFlaggedDocs = order.documents.some((d) => d.status === "flagged");

  if (nextIdx >= STAGE_INDEX_MAP.DOCUMENT_VERIFICATION && hasMissingDocs) {
    return {
      ok: false,
      error:
        "Cannot move to verification or beyond while required documents are missing.",
    };
  }

  if (
    nextIdx >= STAGE_INDEX_MAP.PROFESSIONAL_ASSIGNED &&
    (hasMissingDocs || hasFlaggedDocs)
  ) {
    return {
      ok: false,
      error:
        "Resolve all missing or flagged documents before assigning/advancing.",
    };
  }

  if (
    nextIdx >= STAGE_INDEX_MAP.APPLICATION_PREPARATION &&
    !order.professional
  ) {
    return {
      ok: false,
      error:
        "Assign a qualified professional before advancing to Application Preparation.",
    };
  }

  return { ok: true };
}

export function GSTFlowProvider({ children }: { children: React.ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false);

  const [orders, setOrders] = useState<GSTOrder[]>(() =>
    typeof window !== "undefined" ? loadOrdersFromStorage() : INITIAL_DEMO_ORDERS
  );
  const [config, setConfig] = useState<GSTFlowConfig>(() =>
    typeof window !== "undefined"
      ? loadConfigFromStorage()
      : { servicePrice: DEFAULT_SERVICE_PRICE }
  );
  const [activeOrderId, setActiveOrderIdState] = useState<string>(() =>
    typeof window !== "undefined"
      ? loadActiveOrderId()
      : INITIAL_DEMO_ORDERS[0].orderId
  );

  useEffect(() => {
    const frame = requestAnimationFrame(() => setIsHydrated(true));
    const handleStorage = () => {
      setOrders(loadOrdersFromStorage());
      setConfig(loadConfigFromStorage());
      setActiveOrderIdState(loadActiveOrderId());
    };
    window.addEventListener("storage", handleStorage);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const persistOrders = useCallback(
    (updater: (prev: GSTOrder[]) => GSTOrder[]) => {
      setOrders((prev) => {
        const next = updater(prev);
        saveOrdersToStorage(next);
        return next;
      });
    },
    []
  );

  const setActiveOrderId = useCallback((orderId: string) => {
    setActiveOrderIdState(orderId);
    saveActiveOrderId(orderId);
  }, []);

  const updateServicePrice = useCallback((price: number) => {
    const validPrice = Math.max(1, Math.round(price));
    const nextConfig = { servicePrice: validPrice };
    setConfig(nextConfig);
    saveConfigToStorage(nextConfig);
  }, []);

  const visibleOrders = isHydrated ? orders : INITIAL_DEMO_ORDERS;
  const visibleConfig = isHydrated
    ? config
    : { servicePrice: DEFAULT_SERVICE_PRICE };
  const visibleActiveOrderId = isHydrated
    ? activeOrderId
    : INITIAL_DEMO_ORDERS[0].orderId;

  const getOrderById = useCallback(
    (orderId: string) => visibleOrders.find((o) => o.orderId === orderId),
    [visibleOrders]
  );

  const createOrder = useCallback(
    (input: NewOrderInput): GSTOrder => {
      const now = new Date().toISOString();
      const nextNum = orders.length + 1;
      const padded = String(nextNum).padStart(3, "0");
      const randomSuffix = Math.floor(10 + Math.random() * 89);
      const orderId = `GST-2027-${padded}${randomSuffix}`;

      const missingCount = input.documents.filter(
        (d) => d.status === "missing"
      ).length;
      const initialStage: StageKey =
        missingCount > 0 ? "DOCUMENTS_PENDING" : "DOCUMENT_VERIFICATION";

      const estDate = new Date();
      estDate.setDate(estDate.getDate() + 7);
      const estFormatted = estDate.toLocaleDateString("en-IN", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

      const newOrder: GSTOrder = {
        orderId,
        createdAt: now,
        updatedAt: now,
        currentStage: initialStage,
        actionRequired: missingCount > 0,
        actionReason:
          missingCount > 0
            ? `${missingCount} required document(s) still need to be uploaded.`
            : undefined,
        estimatedTurnaround:
          "5–8 business days (illustrative, subject to document completeness & government processing)",
        estimatedCompletionDate: `${estFormatted} (Estimate)`,
        servicePrice: config.servicePrice,
        businessInfo: input.businessInfo,
        applicantInfo: input.applicantInfo,
        documents: input.documents,
        notes: [
          {
            id: `note-${Date.now()}`,
            author: "GSTFlow Onboarding Team",
            message:
              missingCount > 0
                ? "Order confirmed! Please upload the remaining documents so our professional can begin verification."
                : "Order confirmed and all 5 documents received! Our verification team is reviewing your files.",
            createdAt: now,
            isActionRequired: missingCount > 0,
          },
        ],
        notifications: [
          {
            id: `notif-${Date.now()}-1`,
            orderId,
            title: "Order Placed Successfully",
            message: `Your GST registration order ${orderId} has been confirmed.`,
            timestamp: now,
            type: "success",
            read: false,
          },
          {
            id: `notif-${Date.now()}-2`,
            orderId,
            title:
              missingCount > 0
                ? "Documents Pending Upload"
                : "Documents Under Review",
            message:
              missingCount > 0
                ? "We have received your order. Please upload the remaining documents so our professional can begin verification."
                : "Our team is reviewing your submitted documents. You will receive an update once verification is complete.",
            timestamp: now,
            type: missingCount > 0 ? "action" : "info",
            read: false,
          },
        ],
        stageHistory: [
          {
            stage: "ORDER_PLACED",
            timestamp: now,
            note: `Order ${orderId} confirmed.`,
          },
          {
            stage: initialStage,
            timestamp: now,
            note:
              missingCount > 0
                ? `${REQUIRED_DOCUMENTS.length - missingCount} of 5 documents uploaded.`
                : "All 5 documents uploaded; verification started.",
          },
        ],
        supportMessages: [],
      };

      persistOrders((prev) => [newOrder, ...prev]);
      setActiveOrderId(orderId);
      return newOrder;
    },
    [config.servicePrice, orders.length, persistOrders, setActiveOrderId]
  );

  const uploadOrderDocument = useCallback(
    (
      orderId: string,
      docKey: DocumentKey,
      fileName: string,
      fileSize: string
    ) => {
      const now = new Date().toISOString();
      persistOrders((prev) =>
        prev.map((order) => {
          if (order.orderId !== orderId) return order;
          const updatedDocs = order.documents.map((doc) =>
            doc.key === docKey
              ? {
                  ...doc,
                  status: "uploaded" as DocumentStatus,
                  fileName,
                  fileSize,
                  uploadedAt: now,
                  flagReason: undefined,
                }
              : doc
          );
          const stillMissingOrFlagged = updatedDocs.some(
            (d) => d.status === "missing" || d.status === "flagged"
          );
          const nextStage: StageKey =
            !stillMissingOrFlagged &&
            (order.currentStage === "ORDER_PLACED" ||
              order.currentStage === "DOCUMENTS_PENDING")
              ? "DOCUMENT_VERIFICATION"
              : order.currentStage;

          const docLabel =
            updatedDocs.find((d) => d.key === docKey)?.label ?? docKey;

          return {
            ...order,
            currentStage: nextStage,
            actionRequired: stillMissingOrFlagged,
            actionReason: stillMissingOrFlagged
              ? order.actionReason
              : undefined,
            documents: updatedDocs,
            updatedAt: now,
            notifications: [
              {
                id: `notif-${Date.now()}`,
                orderId,
                title: `${docLabel} Uploaded`,
                message: stillMissingOrFlagged
                  ? `${fileName} received. Please upload any remaining documents.`
                  : `All required documents are now uploaded and queued for verification.`,
                timestamp: now,
                type: "success",
                read: false,
              },
              ...order.notifications,
            ],
            stageHistory:
              nextStage !== order.currentStage
                ? upsertStageHistory(
                    order.stageHistory,
                    nextStage,
                    now,
                    "All documents uploaded; moved to verification."
                  )
                : order.stageHistory,
          };
        })
      );
    },
    [persistOrders]
  );

  const setDemoState = useCallback(
    (orderId: string, demoState: DemoStateKey) => {
      persistOrders((prev) =>
        prev.map((order) =>
          order.orderId === orderId
            ? applyDemoStateToOrder(order, demoState)
            : order
        )
      );
    },
    [persistOrders]
  );

  const updateDocumentStatus = useCallback(
    (
      orderId: string,
      docKey: DocumentKey,
      status: DocumentStatus,
      flagReason?: string
    ) => {
      const now = new Date().toISOString();
      persistOrders((prev) =>
        prev.map((order) => {
          if (order.orderId !== orderId) return order;
          const targetDoc = order.documents.find((d) => d.key === docKey);
          if (!targetDoc) return order;
          if (status === "verified" && targetDoc.status === "missing") {
            return order;
          }

          const updatedDocs = order.documents.map((doc) =>
            doc.key === docKey
              ? {
                  ...doc,
                  status,
                  flagReason: status === "flagged" ? flagReason : undefined,
                }
              : doc
          );
          const hasFlagged = updatedDocs.some((d) => d.status === "flagged");
          const hasMissing = updatedDocs.some((d) => d.status === "missing");

          return {
            ...order,
            documents: updatedDocs,
            actionRequired: hasFlagged || hasMissing,
            actionReason: hasFlagged
              ? `Document flagged (${targetDoc.label}): ${flagReason || "Please re-upload a clearer copy."}`
              : hasMissing
              ? "Required documents are still missing."
              : undefined,
            updatedAt: now,
            notifications: [
              {
                id: `notif-${Date.now()}`,
                orderId,
                title:
                  status === "verified"
                    ? `${targetDoc.label} Verified`
                    : status === "flagged"
                    ? `Action Required: ${targetDoc.label}`
                    : `${targetDoc.label} Status Updated`,
                message:
                  status === "flagged"
                    ? flagReason ||
                      `Your ${targetDoc.label} needs to be re-uploaded.`
                    : `Your ${targetDoc.label} has been marked as ${status}.`,
                timestamp: now,
                type: status === "flagged" ? "action" : "info",
                read: false,
              },
              ...order.notifications,
            ],
          };
        })
      );
    },
    [persistOrders]
  );

  const assignProfessional = useCallback(
    (orderId: string, professionalIndex: number) => {
      const prof =
        PROFESSIONALS_POOL[professionalIndex] ?? PROFESSIONALS_POOL[0];
      const now = new Date().toISOString();
      persistOrders((prev) =>
        prev.map((order) => {
          if (order.orderId !== orderId) return order;
          const hasMissingOrFlagged = order.documents.some(
            (d) => d.status === "missing" || d.status === "flagged"
          );
          const canAdvanceToAssigned =
            !hasMissingOrFlagged &&
            (order.currentStage === "ORDER_PLACED" ||
              order.currentStage === "DOCUMENTS_PENDING" ||
              order.currentStage === "DOCUMENT_VERIFICATION");
          const nextStage: StageKey = canAdvanceToAssigned
            ? "PROFESSIONAL_ASSIGNED"
            : order.currentStage;
          return {
            ...order,
            currentStage: nextStage,
            professional: { ...prof, assignedAt: now },
            updatedAt: now,
            notifications: [
              {
                id: `notif-${Date.now()}`,
                orderId,
                title: "Qualified Professional Assigned",
                message: `${prof.name} (${prof.role}) is now handling your GST application.`,
                timestamp: now,
                type: "info",
                read: false,
              },
              ...order.notifications,
            ],
            stageHistory: canAdvanceToAssigned
              ? upsertStageHistory(
                  order.stageHistory,
                  "PROFESSIONAL_ASSIGNED",
                  now,
                  `Assigned to ${prof.name}.`
                )
              : order.stageHistory,
          };
        })
      );
    },
    [persistOrders]
  );

  const advanceOrderStage = useCallback(
    (orderId: string, nextStage: StageKey): StageTransitionResult => {
      const targetOrder = orders.find((o) => o.orderId === orderId);
      if (!targetOrder) {
        return { ok: false, error: "Order not found." };
      }

      const validation = validateStageTransition(targetOrder, nextStage);
      if (!validation.ok) {
        return validation;
      }

      const now = new Date().toISOString();
      persistOrders((prev) =>
        prev.map((order) => {
          if (order.orderId !== orderId) return order;
          const ackRef =
            nextStage === "APPLICATION_SUBMITTED" ||
            nextStage === "REGISTRATION_COMPLETED"
              ? order.acknowledgementRef ||
                `AA270127${Math.floor(100000 + Math.random() * 899999)}K`
              : order.acknowledgementRef;
          const sampleGstin =
            nextStage === "REGISTRATION_COMPLETED"
              ? order.sampleGstin || "27AABCU9603R1ZM"
              : order.sampleGstin;

          return {
            ...order,
            currentStage: nextStage,
            actionRequired: nextStage === "DOCUMENTS_PENDING",
            acknowledgementRef: ackRef,
            sampleGstin,
            completionDays:
              nextStage === "REGISTRATION_COMPLETED"
                ? order.completionDays || 5
                : order.completionDays,
            updatedAt: now,
            notifications: [
              {
                id: `notif-${Date.now()}`,
                orderId,
                title: `Stage Updated: ${nextStage.replace(/_/g, " ")}`,
                message:
                  nextStage === "APPLICATION_SUBMITTED"
                    ? `Your application has been submitted (Ref: ${ackRef}). We will notify you when an update is available.`
                    : nextStage === "REGISTRATION_COMPLETED"
                    ? `Registration completed! Your illustrative sample certificate is ready for download.`
                    : `Your application moved to ${nextStage.replace(/_/g, " ").toLowerCase()}.`,
                timestamp: now,
                type:
                  nextStage === "REGISTRATION_COMPLETED" ||
                  nextStage === "APPLICATION_SUBMITTED"
                    ? "success"
                    : "info",
                read: false,
              },
              ...order.notifications,
            ],
            stageHistory: upsertStageHistory(
              order.stageHistory,
              nextStage,
              now,
              "Updated via Professional Workspace."
            ),
          };
        })
      );

      return { ok: true };
    },
    [orders, persistOrders]
  );

  const addProfessionalNote = useCallback(
    (
      orderId: string,
      author: string,
      message: string,
      isActionRequired = false
    ) => {
      const now = new Date().toISOString();
      persistOrders((prev) =>
        prev.map((order) => {
          if (order.orderId !== orderId) return order;
          return {
            ...order,
            actionRequired: isActionRequired ? true : order.actionRequired,
            actionReason: isActionRequired ? message : order.actionReason,
            updatedAt: now,
            notes: [
              {
                id: `note-${Date.now()}`,
                author,
                message,
                createdAt: now,
                isActionRequired,
              },
              ...order.notes,
            ],
            notifications: [
              {
                id: `notif-${Date.now()}`,
                orderId,
                title: isActionRequired
                  ? "Action Requested by Professional"
                  : "New Note from Professional",
                message,
                timestamp: now,
                type: isActionRequired ? "action" : "info",
                read: false,
              },
              ...order.notifications,
            ],
          };
        })
      );
    },
    [persistOrders]
  );

  const addSupportMessage = useCallback(
    (orderId: string, message: string) => {
      const now = new Date().toISOString();
      persistOrders((prev) =>
        prev.map((order) => {
          if (order.orderId !== orderId) return order;
          const existing = order.supportMessages ?? [];
          return {
            ...order,
            updatedAt: now,
            supportMessages: [
              {
                id: `sup-${Date.now()}`,
                message,
                createdAt: now,
              },
              ...existing,
            ],
          };
        })
      );
    },
    [persistOrders]
  );

  const updateEstimatedTurnaround = useCallback(
    (orderId: string, turnaround: string, completionDate: string) => {
      const now = new Date().toISOString();
      persistOrders((prev) =>
        prev.map((order) =>
          order.orderId === orderId
            ? {
                ...order,
                estimatedTurnaround: turnaround,
                estimatedCompletionDate: completionDate,
                updatedAt: now,
              }
            : order
        )
      );
    },
    [persistOrders]
  );

  const markNotificationRead = useCallback(
    (orderId: string, notificationId: string) => {
      persistOrders((prev) =>
        prev.map((order) =>
          order.orderId === orderId
            ? {
                ...order,
                notifications: order.notifications.map((n) =>
                  n.id === notificationId ? { ...n, read: true } : n
                ),
              }
            : order
        )
      );
    },
    [persistOrders]
  );

  const resetDemoData = useCallback(() => {
    const reset = resetAllDemoStorage();
    setOrders(reset.orders);
    setConfig(reset.config);
    setActiveOrderIdState(reset.activeOrderId);
  }, []);

  return (
    <GSTFlowContext.Provider
      value={{
        orders: visibleOrders,
        config: visibleConfig,
        activeOrderId: visibleActiveOrderId,
        isHydrated,
        setActiveOrderId,
        updateServicePrice,
        getOrderById,
        createOrder,
        uploadOrderDocument,
        setDemoState,
        updateDocumentStatus,
        assignProfessional,
        advanceOrderStage,
        addProfessionalNote,
        addSupportMessage,
        updateEstimatedTurnaround,
        markNotificationRead,
        resetDemoData,
      }}
    >
      {children}
    </GSTFlowContext.Provider>
  );
}

export function useGSTFlow() {
  const ctx = useContext(GSTFlowContext);
  if (!ctx) {
    throw new Error("useGSTFlow must be used within GSTFlowProvider");
  }
  return ctx;
}
