"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  Bell,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  Clock,
  Download,
  FileCheck2,
  HelpCircle,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Upload,
  UserCheck,
} from "lucide-react";
import { useGSTFlow } from "@/context/GSTFlowContext";
import { STAGE_INDEX_MAP, STAGES } from "@/lib/constants";
import {
  getDemoStateFromOrder,
  getProgressPercentage,
} from "@/lib/demo-data";
import { DemoStateKey, DocumentKey } from "@/types/gst";
import {
  formatCurrency,
  formatDateTime,
  StageBadge,
} from "@/components/StatusBadge";
import { formatFileSize, validateDocumentFile } from "@/lib/validation";

const DEMO_STATE_BUTTONS: Array<{ key: DemoStateKey; label: string }> = [
  { key: "WAITING_FOR_DOCUMENTS", label: "Waiting for Documents" },
  { key: "DOCUMENTS_UNDER_REVIEW", label: "Documents Under Review" },
  { key: "PROFESSIONAL_ASSIGNED", label: "Professional Assigned" },
  { key: "APPLICATION_SUBMITTED", label: "Application Submitted" },
  { key: "COMPLETED", label: "Completed" },
  { key: "ACTION_REQUIRED", label: "Action Required" },
];

function OrderTrackingContent() {
  const params = useParams<{ orderId: string }>();
  const router = useRouter();
  const orderId = decodeURIComponent(params.orderId);

  const {
    orders,
    getOrderById,
    setDemoState,
    uploadOrderDocument,
    addSupportMessage,
    markNotificationRead,
    isHydrated,
  } = useGSTFlow();

  const [mounted, setMounted] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [supportSent, setSupportSent] = useState(false);
  const [supportMessage, setSupportMessage] = useState("");

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const order = getOrderById(orderId);

  if (!isHydrated || !mounted) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-56 animate-pulse rounded-2xl bg-slate-200/70" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <AlertCircle className="mx-auto h-12 w-12 text-slate-400" />
        <h1 className="mt-4 text-2xl font-bold text-slate-900">
          Order not found: {orderId}
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          This order ID is not in your browser&apos;s LocalStorage. Choose one
          of the sample orders below or start a new registration.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/track/GST-2027-001"
            className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white"
          >
            View Sample Order GST-2027-001
          </Link>
          <Link
            href="/dashboard"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const currentStageIdx = STAGE_INDEX_MAP[order.currentStage] ?? 0;
  const currentStageDef = STAGES[currentStageIdx];
  const progressPct = getProgressPercentage(order.currentStage);
  const activeDemoState = getDemoStateFromOrder(order);

  const missingOrFlaggedDocs = order.documents.filter(
    (d) => d.status === "missing" || d.status === "flagged"
  );
  const receivedDocs = order.documents.filter(
    (d) => d.status === "uploaded" || d.status === "verified"
  );

  const handleInlineUpload = (
    docKey: DocumentKey,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validationError = validateDocumentFile(file);
    if (validationError) {
      setUploadError(validationError);
      setUploadSuccess(null);
      setTimeout(() => setUploadError(null), 4000);
      return;
    }
    setUploadError(null);
    const sizeLabel = formatFileSize(file.size);
    uploadOrderDocument(order.orderId, docKey, file.name, sizeLabel);
    setUploadSuccess(`${file.name} (${sizeLabel}) validated and saved locally.`);
    setTimeout(() => setUploadSuccess(null), 3500);
  };

  const handleDownloadSampleCertificate = () => {
    const content = [
      "============================================================",
      "   GSTFlow — ILLUSTRATIVE SAMPLE GST REGISTRATION SUMMARY   ",
      "============================================================",
      "NOTE: This is a clearly marked SAMPLE DEMO CERTIFICATE for",
      "prototype evaluation only. Not an official government document.",
      "",
      `Order Reference : ${order.orderId}`,
      `Sample GSTIN    : ${order.sampleGstin || "27AABCU9603R1ZM"}`,
      `ARN Reference   : ${order.acknowledgementRef || "AA270127048291K"}`,
      `Legal Name      : ${order.businessInfo.businessName}`,
      `Constitution    : ${order.businessInfo.businessType}`,
      `PAN             : ${order.businessInfo.panNumber}`,
      `State           : ${order.businessInfo.state}`,
      `Address         : ${order.businessInfo.businessAddress}`,
      `Reviewed By     : ${order.professional?.name || "Qualified CA/GSTP"}`,
      `Status          : Registration Completed (Demo)`,
      "============================================================",
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${order.orderId}-SAMPLE-GST-CERTIFICATE.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportMessage.trim()) return;
    addSupportMessage(order.orderId, supportMessage.trim());
    setSupportSent(true);
    setSupportMessage("");
    setTimeout(() => setSupportSent(false), 4500);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Breadcrumb & Order Switcher */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Dashboard
          </Link>
          <span className="font-mono text-sm font-bold text-slate-900">
            {order.orderId}
          </span>
          <StageBadge
            stage={order.currentStage}
            actionRequired={order.actionRequired}
          />
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-slate-500">
            Switch Order:
          </label>
          <select
            value={order.orderId}
            onChange={(e) => router.push(`/track/${e.target.value}`)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            {orders.map((o) => (
              <option key={o.orderId} value={o.orderId}>
                {o.orderId} — {o.businessInfo.businessName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Interactive Demo Mode Switcher */}
      <div className="mt-5 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50/90 to-indigo-50/70 p-4 shadow-xs">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div className="flex items-start gap-2.5">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
            <div>
              <p className="text-xs font-bold text-slate-900">
                Interactive Demo Mode — Preview Any Customer State
              </p>
              <p className="text-[11px] text-slate-600">
                Click any state below to dynamically simulate how the tracking
                page behaves during that stage (persisted in LocalStorage).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {DEMO_STATE_BUTTONS.map((btn) => {
              const isActive = activeDemoState === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setDemoState(order.orderId, btn.key)}
                  className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-all ${
                    isActive
                      ? "bg-slate-900 text-white shadow-xs"
                      : "border border-blue-200 bg-white text-slate-700 hover:bg-blue-100/60"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {uploadSuccess && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {uploadSuccess}
        </div>
      )}

      {uploadError && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
          <AlertCircle className="h-4 w-4 text-rose-600" />
          {uploadError}
        </div>
      )}

      {/* Main Grid */}
      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Left 8 Columns: Waiting Experience + Progress + Vertical Timeline */}
        <div className="space-y-6 lg:col-span-8">
          {/* Customer Waiting Experience Hero Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  Current Status · Stage {currentStageDef.order} of{" "}
                  {STAGES.length}
                </p>
                <h1 className="mt-1 text-2xl font-bold text-slate-900">
                  {order.businessInfo.businessName}
                </h1>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-right">
                <p className="text-[11px] font-medium text-slate-500">
                  Estimated Completion
                </p>
                <p className="text-xs font-bold text-slate-900">
                  {order.estimatedCompletionDate}
                </p>
              </div>
            </div>

            {/* Empathetic Waiting Message */}
            <div
              className={`mt-4 rounded-xl border p-4 ${
                order.actionRequired
                  ? "border-amber-200 bg-amber-50/70"
                  : "border-blue-100 bg-blue-50/60"
              }`}
            >
              <div className="flex items-start gap-3">
                {order.actionRequired ? (
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                ) : (
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                )}
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {order.actionRequired
                      ? "Customer Action Required"
                      : currentStageDef.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-700">
                    {order.actionRequired && order.actionReason
                      ? order.actionReason
                      : currentStageDef.waitingMessage}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    <strong>What happens next:</strong>{" "}
                    {currentStageDef.whatHappensNext}
                  </p>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs font-medium">
                <span className="text-slate-600">
                  Registration Journey Progress
                </span>
                <span className="font-bold text-slate-900">{progressPct}%</span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-slate-900 to-blue-600 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-500">
                <CalendarClock className="h-3.5 w-3.5 text-slate-400" />
                <span>{order.estimatedTurnaround}</span>
              </div>
            </div>
          </div>

          {/* Vertical 7-Stage Progress Timeline */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900">
              Application Timeline
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Every milestone, timestamp, and next step in your GST
              registration.
            </p>

            <div className="mt-6 space-y-0">
              {STAGES.map((stage, idx) => {
                const isPast = idx < currentStageIdx;
                const isCurrent = idx === currentStageIdx;
                const isFuture = idx > currentStageIdx;

                const historyMatch = order.stageHistory.find(
                  (h) => h.stage === stage.key
                );

                const stageActionRequired =
                  isCurrent && order.actionRequired;

                const statusLabel = stageActionRequired
                  ? "Action Required"
                  : isPast ||
                    (isCurrent && stage.key === "REGISTRATION_COMPLETED")
                  ? "Completed"
                  : isCurrent
                  ? "In Progress"
                  : "Pending";

                const statusBadgeStyle = stageActionRequired
                  ? "bg-amber-50 text-amber-800 ring-amber-600/20"
                  : statusLabel === "Completed"
                  ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
                  : statusLabel === "In Progress"
                  ? "bg-blue-50 text-blue-700 ring-blue-700/20"
                  : "bg-slate-100 text-slate-500 ring-slate-500/15";

                return (
                  <div key={stage.key} className="relative flex gap-4 pb-7 last:pb-0">
                    {/* Vertical Line */}
                    {idx < STAGES.length - 1 && (
                      <div
                        className={`absolute left-[15px] top-8 h-[calc(100%-24px)] w-0.5 ${
                          isPast ? "bg-emerald-500" : "bg-slate-200"
                        }`}
                      />
                    )}

                    {/* Node Icon */}
                    <div
                      className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${
                        stageActionRequired
                          ? "border-amber-500 bg-amber-50 text-amber-700"
                          : isPast ||
                            (isCurrent &&
                              stage.key === "REGISTRATION_COMPLETED")
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : isCurrent
                          ? "border-blue-600 bg-blue-50 text-blue-700"
                          : "border-slate-200 bg-white text-slate-400"
                      }`}
                    >
                      {isPast ||
                      (isCurrent && stage.key === "REGISTRATION_COMPLETED")
                        ? "✓"
                        : stage.order}
                    </div>

                    {/* Stage Content */}
                    <div
                      className={`flex-1 rounded-xl border p-4 ${
                        isCurrent
                          ? "border-blue-200 bg-slate-50/70"
                          : isFuture
                          ? "border-slate-100 bg-white opacity-75"
                          : "border-slate-200/80 bg-white"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-semibold text-slate-900">
                            {stage.title}
                          </h3>
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${statusBadgeStyle}`}
                          >
                            {statusLabel}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400">
                          {historyMatch
                            ? formatDateTime(historyMatch.timestamp)
                            : isCurrent
                            ? formatDateTime(order.updatedAt)
                            : "Upcoming"}
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {stage.defaultDescription}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                        <span>
                          <strong>Next:</strong> {stage.whatHappensNext}
                        </span>
                        <span
                          className={`font-medium ${
                            stageActionRequired
                              ? "text-amber-700"
                              : "text-slate-400"
                          }`}
                        >
                          Customer action:{" "}
                          {stageActionRequired ? "Required" : "Not required"}
                        </span>
                      </div>

                      {/* Stage 2 Detail: Received vs Missing Docs */}
                      {stage.key === "DOCUMENTS_PENDING" &&
                        (isCurrent || missingOrFlaggedDocs.length > 0) && (
                          <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3 text-xs">
                            <div className="flex flex-wrap gap-3">
                              <span className="text-emerald-700">
                                Received: {receivedDocs.length}/5
                              </span>
                              <span className="text-amber-700">
                                Missing/Flagged: {missingOrFlaggedDocs.length}
                              </span>
                            </div>
                            {missingOrFlaggedDocs.length > 0 && (
                              <div className="mt-2 flex flex-wrap gap-2">
                                {missingOrFlaggedDocs.map((doc) => (
                                  <label
                                    key={doc.key}
                                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-900 hover:bg-amber-100"
                                  >
                                    <Upload className="h-3 w-3" />
                                    Upload {doc.label}
                                    <input
                                      type="file"
                                      accept=".pdf,.jpg,.jpeg,.png"
                                      className="hidden"
                                      onChange={(e) =>
                                        handleInlineUpload(doc.key, e)
                                      }
                                    />
                                  </label>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                      {/* Stage 4 Detail: Assigned Professional */}
                      {stage.key === "PROFESSIONAL_ASSIGNED" &&
                        order.professional && (
                          <div className="mt-3 flex items-center gap-3 rounded-lg border border-indigo-100 bg-indigo-50/60 p-3 text-xs">
                            <UserCheck className="h-5 w-5 shrink-0 text-indigo-700" />
                            <div>
                              <p className="font-semibold text-slate-900">
                                {order.professional.name} —{" "}
                                {order.professional.role}
                              </p>
                              <p className="text-[11px] text-slate-600">
                                {order.professional.qualification} · Assigned{" "}
                                {formatDateTime(order.professional.assignedAt)}
                              </p>
                            </div>
                          </div>
                        )}

                      {/* Stage 6 Detail: ARN */}
                      {stage.key === "APPLICATION_SUBMITTED" &&
                        order.acknowledgementRef && (
                          <div className="mt-3 flex items-center justify-between rounded-lg border border-sky-200 bg-sky-50/70 px-3 py-2 text-xs">
                            <span className="font-medium text-sky-900">
                              Acknowledgement Reference (ARN)
                            </span>
                            <span className="font-mono font-bold text-sky-950">
                              {order.acknowledgementRef}
                            </span>
                          </div>
                        )}

                      {/* Stage 7 Detail: Sample Certificate Download */}
                      {stage.key === "REGISTRATION_COMPLETED" &&
                        order.currentStage === "REGISTRATION_COMPLETED" && (
                          <div className="mt-3 flex flex-col justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 sm:flex-row sm:items-center">
                            <div className="text-xs">
                              <p className="font-semibold text-emerald-900">
                                Sample Demo GSTIN:{" "}
                                <span className="font-mono">
                                  {order.sampleGstin || "27AABCU9603R1ZM"}
                                </span>
                              </p>
                              <p className="text-[11px] text-emerald-700">
                                Illustrative sample certificate for prototype
                                verification only.
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={handleDownloadSampleCertificate}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                            >
                              <Download className="h-3.5 w-3.5" />
                              Download Sample Certificate
                            </button>
                          </div>
                        )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 4 Columns: Summary, Document Checklist, Pro Notes, Notifications, Support */}
        <div className="space-y-6 lg:col-span-4">
          {/* Order Summary */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">
                Order Summary
              </h2>
              <Link
                href="/professional"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 hover:underline"
              >
                <Briefcase className="h-3 w-3" />
                Open in Pro View
              </Link>
            </div>

            <dl className="mt-4 space-y-2 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Order ID</dt>
                <dd className="font-mono font-semibold text-slate-900">
                  {order.orderId}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Applicant</dt>
                <dd className="font-medium text-slate-900">
                  {order.applicantInfo.fullName}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">PAN</dt>
                <dd className="font-mono font-medium text-slate-900">
                  {order.businessInfo.panNumber}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">State</dt>
                <dd className="font-medium text-slate-900">
                  {order.businessInfo.state}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-t border-slate-100 pt-2">
                <dt className="text-slate-500">Service Fee</dt>
                <dd className="font-bold text-slate-900">
                  {formatCurrency(order.servicePrice)}
                </dd>
              </div>
            </dl>
          </div>

          {/* Document Checklist */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-blue-700" />
                <h2 className="text-sm font-bold text-slate-900">
                  Document Checklist
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-600">
                {receivedDocs.length}/5
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {order.documents.map((doc) => {
                const badgeColor =
                  doc.status === "verified"
                    ? "bg-emerald-50 text-emerald-700"
                    : doc.status === "uploaded"
                    ? "bg-blue-50 text-blue-700"
                    : doc.status === "flagged"
                    ? "bg-rose-50 text-rose-700"
                    : "bg-amber-50 text-amber-800";
                return (
                  <div
                    key={doc.key}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-900">
                        {doc.label}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${badgeColor}`}
                      >
                        {doc.status}
                      </span>
                    </div>
                    {doc.fileName && (
                      <p className="mt-1 truncate font-mono text-[11px] text-slate-500">
                        {doc.fileName} ({doc.fileSize})
                      </p>
                    )}
                    {doc.flagReason && (
                      <p className="mt-1 text-[11px] text-rose-700">
                        {doc.flagReason}
                      </p>
                    )}
                    {(doc.status === "missing" || doc.status === "flagged") && (
                      <label className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50">
                        <Upload className="h-3 w-3" />
                        {doc.status === "flagged" ? "Re-upload" : "Upload"}
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          onChange={(e) => handleInlineUpload(doc.key, e)}
                        />
                      </label>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Professional Notes */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-blue-700" />
              <h2 className="text-sm font-bold text-slate-900">
                Professional Updates & Notes
              </h2>
            </div>
            <div className="mt-3 space-y-2.5">
              {order.notes.map((note) => (
                <div
                  key={note.id}
                  className={`rounded-xl border p-3 text-xs ${
                    note.isActionRequired
                      ? "border-amber-200 bg-amber-50/60"
                      : "border-slate-100 bg-slate-50/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900">
                      {note.author}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {formatDateTime(note.createdAt)}
                    </span>
                  </div>
                  <p className="mt-1 leading-relaxed text-slate-700">
                    {note.message}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Notification History */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-blue-700" />
              <h2 className="text-sm font-bold text-slate-900">
                Notification History
              </h2>
            </div>
            <div className="mt-3 space-y-2">
              {order.notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => markNotificationRead(order.orderId, n.id)}
                  className={`cursor-pointer rounded-xl border p-3 text-xs ${
                    n.read
                      ? "border-slate-100 bg-white"
                      : "border-blue-200 bg-blue-50/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">
                      {n.title}
                    </span>
                    {!n.read && (
                      <span className="h-2 w-2 rounded-full bg-blue-600" />
                    )}
                  </div>
                  <p className="mt-1 text-slate-600">{n.message}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Support / Help Section */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-blue-700" />
              <h2 className="text-sm font-bold text-slate-900">
                Need Help With This Order?
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Send a quick question to your assigned GST compliance team.
            </p>
            <form onSubmit={handleSupportSubmit} className="mt-3 space-y-2.5">
              <textarea
                rows={2}
                value={supportMessage}
                onChange={(e) => setSupportMessage(e.target.value)}
                placeholder="Ask about a document or stage..."
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Send Message to Support
              </button>
              {supportSent && (
                <p className="text-xs font-medium text-emerald-700">
                  Demo support message saved locally in your browser. In
                  production, this would notify your assigned CA/support team.
                </p>
              )}
            </form>

            {order.supportMessages && order.supportMessages.length > 0 && (
              <div className="mt-4 space-y-2 border-t border-slate-100 pt-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Saved Support Messages
                </p>
                {order.supportMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 text-xs"
                  >
                    <p className="text-slate-800">{msg.message}</p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      Saved {formatDateTime(msg.createdAt)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderTrackingPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-56 animate-pulse rounded-2xl bg-slate-200/70" />
        </div>
      }
    >
      <OrderTrackingContent />
    </Suspense>
  );
}
