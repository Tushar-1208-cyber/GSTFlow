"use client";

import React from "react";
import { StageKey } from "@/types/gst";

export function StageBadge({
  stage,
  actionRequired,
}: {
  stage: StageKey;
  actionRequired?: boolean;
}) {
  if (actionRequired && stage !== "REGISTRATION_COMPLETED") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-600/20">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
        Action Required
      </span>
    );
  }

  switch (stage) {
    case "ORDER_PLACED":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-600/15">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
          Order Placed
        </span>
      );
    case "DOCUMENTS_PENDING":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-600/20">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          Documents Pending
        </span>
      );
    case "DOCUMENT_VERIFICATION":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/20">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
          Under Verification
        </span>
      );
    case "PROFESSIONAL_ASSIGNED":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/20">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
          Professional Assigned
        </span>
      );
    case "APPLICATION_PREPARATION":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/20">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
          Preparing Application
        </span>
      );
    case "APPLICATION_SUBMITTED":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700 ring-1 ring-inset ring-sky-700/20">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-600" />
          Application Submitted
        </span>
      );
    case "REGISTRATION_COMPLETED":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
          Completed
        </span>
      );
  }
}

export function formatDateTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString("en-IN", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
