"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  FileCheck2,
  Info,
  MessageSquarePlus,
  Settings,
  UserCheck,
} from "lucide-react";
import { useGSTFlow } from "@/context/GSTFlowContext";
import { PROFESSIONALS_POOL, STAGES } from "@/lib/constants";
import { DocumentKey, StageKey } from "@/types/gst";
import {
  formatCurrency,
  formatDateTime,
  StageBadge,
} from "@/components/StatusBadge";

export default function ProfessionalWorkspacePage() {
  const {
    orders,
    config,
    updateServicePrice,
    updateDocumentStatus,
    assignProfessional,
    advanceOrderStage,
    addProfessionalNote,
    updateEstimatedTurnaround,
    isHydrated,
  } = useGSTFlow();

  const [selectedOrderId, setSelectedOrderId] = useState<string>(
    orders[0]?.orderId || "GST-2027-001"
  );
  const [noteText, setNoteText] = useState("");
  const [noteActionRequired, setNoteActionRequired] = useState(false);
  const [flagReasonInput, setFlagReasonInput] = useState<
    Record<string, string>
  >({});
  const [turnaroundInput, setTurnaroundInput] = useState("");
  const [completionDateInput, setCompletionDateInput] = useState("");
  const [priceInput, setPriceInput] = useState(String(config.servicePrice));
  const [stageError, setStageError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const selectedOrder =
    orders.find((o) => o.orderId === selectedOrderId) ?? orders[0];

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-56 animate-pulse rounded-2xl bg-slate-200/70" />
      </div>
    );
  }

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder || !noteText.trim()) return;
    const author =
      selectedOrder.professional?.name || "GSTFlow Verification Desk";
    addProfessionalNote(
      selectedOrder.orderId,
      author,
      noteText.trim(),
      noteActionRequired
    );
    setNoteText("");
    setNoteActionRequired(false);
    showToast("Note published to customer tracking page.");
  };

  const handleFlagDoc = (docKey: DocumentKey) => {
    if (!selectedOrder) return;
    const reason =
      flagReasonInput[docKey]?.trim() ||
      "Document is unclear or incomplete. Please upload a legible copy.";
    updateDocumentStatus(selectedOrder.orderId, docKey, "flagged", reason);
    showToast("Document flagged; customer notified.");
  };

  const handleUpdateTurnaround = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;
    updateEstimatedTurnaround(
      selectedOrder.orderId,
      turnaroundInput.trim() || selectedOrder.estimatedTurnaround,
      completionDateInput.trim() || selectedOrder.estimatedCompletionDate
    );
    showToast("Estimated turnaround updated.");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header & Demo Notice */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-blue-700" />
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Professional Workspace
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Review incoming GST orders, verify documents, assign CAs, and
            advance stages. All updates sync immediately to customer tracking.
          </p>
        </div>

        {/* Configurable Service Price */}
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 shadow-xs">
          <Settings className="h-4 w-4 text-slate-500" />
          <label className="text-xs font-medium text-slate-600">
            Service Fee (₹):
          </label>
          <input
            type="number"
            min={1}
            value={priceInput}
            onChange={(e) => setPriceInput(e.target.value)}
            className="w-20 rounded-lg border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-900"
          />
          <button
            type="button"
            onClick={() => {
              const num = Number(priceInput);
              if (num > 0) {
                updateServicePrice(num);
                showToast(`Service fee updated to ${formatCurrency(num)}.`);
              }
            }}
            className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs text-blue-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
        <span>
          <strong>Demo-Data Notice:</strong> This workspace operates on
          LocalStorage demo data. Any changes you make here automatically
          reflect on the customer&apos;s{" "}
          <Link
            href={`/track/${selectedOrder?.orderId || "GST-2027-001"}`}
            className="font-semibold underline"
          >
            tracking page
          </Link>
          .
        </span>
      </div>

      {toast && (
        <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {toast}
        </div>
      )}

      {/* Main Split Layout */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Incoming Orders Queue */}
        <div className="lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="px-2 text-sm font-bold text-slate-900">
              Incoming Orders ({orders.length})
            </h2>
            <div className="mt-3 space-y-2">
              {orders.map((order) => {
                const isSelected = order.orderId === selectedOrder?.orderId;
                return (
                  <button
                    key={order.orderId}
                    type="button"
                    onClick={() => {
                      setSelectedOrderId(order.orderId);
                      setTurnaroundInput(order.estimatedTurnaround);
                      setCompletionDateInput(order.estimatedCompletionDate);
                      setStageError(null);
                    }}
                    className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                      isSelected
                        ? "border-blue-600 bg-blue-50/60"
                        : "border-slate-100 bg-slate-50/50 hover:bg-slate-100/70"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-slate-900">
                        {order.orderId}
                      </span>
                      <StageBadge
                        stage={order.currentStage}
                        actionRequired={order.actionRequired}
                      />
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-slate-900">
                      {order.businessInfo.businessName}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {order.applicantInfo.fullName} · {order.businessInfo.state}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Order Management */}
        {selectedOrder && (
          <div className="space-y-6 lg:col-span-8">
            {/* Customer & Business Details */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-blue-700">
                      {selectedOrder.orderId}
                    </span>
                    <StageBadge
                      stage={selectedOrder.currentStage}
                      actionRequired={selectedOrder.actionRequired}
                    />
                  </div>
                  <h2 className="mt-1 text-xl font-bold text-slate-900">
                    {selectedOrder.businessInfo.businessName}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {selectedOrder.businessInfo.businessType} · PAN:{" "}
                    <span className="font-mono font-semibold text-slate-700">
                      {selectedOrder.businessInfo.panNumber}
                    </span>
                  </p>
                </div>

                <Link
                  href={`/track/${selectedOrder.orderId}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  View Customer Tracker
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-5 grid gap-4 rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-xs sm:grid-cols-2">
                <div>
                  <p className="text-slate-500">Applicant</p>
                  <p className="font-semibold text-slate-900">
                    {selectedOrder.applicantInfo.fullName} (
                    {selectedOrder.applicantInfo.businessCategory})
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">Contact</p>
                  <p className="font-medium text-slate-900">
                    {selectedOrder.applicantInfo.email} ·{" "}
                    {selectedOrder.applicantInfo.phone}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-slate-500">Registered Address</p>
                  <p className="font-medium text-slate-900">
                    {selectedOrder.businessInfo.businessAddress},{" "}
                    {selectedOrder.businessInfo.state}
                  </p>
                </div>
              </div>
            </div>

            {/* Stage & Professional Assignment Controls */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2">
                  <UserCheck className="h-4 w-4 text-blue-700" />
                  <h3 className="text-sm font-bold text-slate-900">
                    Assign Qualified Professional
                  </h3>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Current:{" "}
                  <strong className="text-slate-800">
                    {selectedOrder.professional?.name || "Unassigned"}
                  </strong>
                </p>
                <div className="mt-3 space-y-2">
                  {PROFESSIONALS_POOL.map((prof, idx) => (
                    <button
                      key={prof.name}
                      type="button"
                      onClick={() => {
                        assignProfessional(selectedOrder.orderId, idx);
                        showToast(`Assigned ${prof.name} to order.`);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                        selectedOrder.professional?.name === prof.name
                          ? "border-blue-600 bg-blue-50 font-semibold text-blue-900"
                          : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <div>
                        <p className="font-semibold text-slate-900">
                          {prof.name}
                        </p>
                        <p className="text-[11px] text-slate-500">{prof.role}</p>
                      </div>
                      <span className="text-[11px] font-semibold text-blue-700">
                        Assign
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900">
                  Advance Application Stage
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Set the current stage directly to update the customer&apos;s
                  live timeline.
                </p>
                <div className="mt-3">
                  <select
                    value={selectedOrder.currentStage}
                    onChange={(e) => {
                      const res = advanceOrderStage(
                        selectedOrder.orderId,
                        e.target.value as StageKey
                      );
                      if (!res.ok) {
                        setStageError(
                          res.error || "Invalid stage transition."
                        );
                      } else {
                        setStageError(null);
                        showToast("Application stage updated.");
                      }
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    {STAGES.map((s) => (
                      <option key={s.key} value={s.key}>
                        {s.order}. {s.title}
                      </option>
                    ))}
                  </select>
                  {stageError && (
                    <p className="mt-2 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-2 text-[11px] font-medium text-rose-800">
                      {stageError}
                    </p>
                  )}
                </div>

                {/* Turnaround Update */}
                <form
                  onSubmit={handleUpdateTurnaround}
                  className="mt-4 space-y-2 border-t border-slate-100 pt-4"
                >
                  <label className="block text-[11px] font-semibold text-slate-600">
                    Update Estimated Turnaround Window
                  </label>
                  <input
                    type="text"
                    value={turnaroundInput || selectedOrder.estimatedTurnaround}
                    onChange={(e) => setTurnaroundInput(e.target.value)}
                    placeholder="e.g., 5–7 business days (illustrative)"
                    className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-900"
                  />
                  <label className="block text-[11px] font-semibold text-slate-600">
                    Update Estimated Completion Date
                  </label>
                  <input
                    type="text"
                    value={
                      completionDateInput ||
                      selectedOrder.estimatedCompletionDate
                    }
                    onChange={(e) => setCompletionDateInput(e.target.value)}
                    placeholder="e.g., Dec 17, 2026 (Estimate)"
                    className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-900"
                  />
                  <button
                    type="submit"
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Save Estimate
                  </button>
                </form>
              </div>
            </div>

            {/* Document Verification Review */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-blue-700" />
                <h3 className="text-sm font-bold text-slate-900">
                  Document Verification Checklist
                </h3>
              </div>

              <div className="mt-4 space-y-3">
                {selectedOrder.documents.map((doc) => (
                  <div
                    key={doc.key}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900">
                            {doc.label}
                          </span>
                          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold capitalize text-slate-700 ring-1 ring-slate-200">
                            {doc.status}
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-[11px] text-slate-500">
                          {doc.fileName
                            ? `${doc.fileName} (${doc.fileSize})`
                            : "No file uploaded yet"}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={doc.status === "missing"}
                          title={
                            doc.status === "missing"
                              ? "Cannot verify until customer uploads a file"
                              : "Mark document as verified"
                          }
                          onClick={() => {
                            updateDocumentStatus(
                              selectedOrder.orderId,
                              doc.key,
                              "verified"
                            );
                            showToast(`${doc.label} marked verified.`);
                          }}
                          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          Verify
                        </button>
                        <button
                          type="button"
                          onClick={() => handleFlagDoc(doc.key)}
                          className="inline-flex items-center gap-1 rounded-lg bg-amber-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-amber-700"
                        >
                          <AlertTriangle className="h-3 w-3" />
                          Flag Issue
                        </button>
                      </div>
                    </div>

                    <div className="mt-2.5">
                      <input
                        type="text"
                        value={flagReasonInput[doc.key] || ""}
                        onChange={(e) =>
                          setFlagReasonInput((prev) => ({
                            ...prev,
                            [doc.key]: e.target.value,
                          }))
                        }
                        placeholder="Optional flag reason (e.g., Address proof is cropped or blurry)"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Add Customer-Visible Note */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <MessageSquarePlus className="h-4 w-4 text-blue-700" />
                <h3 className="text-sm font-bold text-slate-900">
                  Add Note Visible to Customer
                </h3>
              </div>
              <form onSubmit={handleAddNote} className="mt-3 space-y-3">
                <textarea
                  rows={2}
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Write an update or clarification request for the customer..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="flex items-center gap-2 text-xs text-slate-700">
                    <input
                      type="checkbox"
                      checked={noteActionRequired}
                      onChange={(e) => setNoteActionRequired(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300"
                    />
                    Mark as Action Required for Customer
                  </label>
                  <button
                    type="submit"
                    className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    Publish Note
                  </button>
                </div>
              </form>

              <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                {selectedOrder.notes.map((n) => (
                  <div
                    key={n.id}
                    className="rounded-xl bg-slate-50 p-3 text-xs"
                  >
                    <div className="flex justify-between text-slate-500">
                      <span className="font-semibold text-slate-900">
                        {n.author}
                      </span>
                      <span>{formatDateTime(n.createdAt)}</span>
                    </div>
                    <p className="mt-1 text-slate-700">{n.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
