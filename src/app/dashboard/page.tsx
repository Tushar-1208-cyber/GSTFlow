"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CalendarClock,
  CheckCircle2,
  FilePlus2,
  FolderOpen,
  AlertTriangle,
} from "lucide-react";
import { useGSTFlow } from "@/context/GSTFlowContext";
import { getProgressPercentage } from "@/lib/demo-data";
import {
  formatCurrency,
  formatDateTime,
  StageBadge,
} from "@/components/StatusBadge";

export default function CustomerDashboardPage() {
  const {
    orders,
    activeOrderId,
    setActiveOrderId,
    markNotificationRead,
    isHydrated,
  } = useGSTFlow();

  const activeOrder =
    orders.find((o) => o.orderId === activeOrderId) ?? orders[0];

  const allNotifications = orders
    .flatMap((o) => o.notifications)
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )
    .slice(0, 6);

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-40 animate-pulse rounded-2xl bg-slate-200/70" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Welcome back to GSTFlow
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track your active GST registration, review notifications, and switch
            between sample orders.
          </p>
        </div>
        <Link
          href="/apply"
          className="inline-flex items-center gap-2 self-start rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-blue-700"
        >
          <FilePlus2 className="h-4 w-4" />
          New GST Application
        </Link>
      </div>

      {!activeOrder ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <FolderOpen className="mx-auto h-10 w-10 text-slate-400" />
          <h2 className="mt-3 text-base font-semibold text-slate-900">
            No GST applications yet
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Start a new registration to see your live tracking timeline.
          </p>
          <Link
            href="/apply"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white"
          >
            Start GST Registration
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Active Application + Order History */}
          <div className="space-y-8 lg:col-span-8">
            {/* Active Application Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                    Active Application
                  </span>
                  <div className="mt-1 flex flex-wrap items-center gap-2.5">
                    <h2 className="text-xl font-bold text-slate-900">
                      {activeOrder.businessInfo.businessName}
                    </h2>
                    <span className="rounded-lg bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700">
                      {activeOrder.orderId}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Applicant: {activeOrder.applicantInfo.fullName} ·{" "}
                    {activeOrder.businessInfo.businessType} ·{" "}
                    {activeOrder.businessInfo.state}
                  </p>
                </div>

                <StageBadge
                  stage={activeOrder.currentStage}
                  actionRequired={activeOrder.actionRequired}
                />
              </div>

              {activeOrder.actionRequired && activeOrder.actionReason && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>{activeOrder.actionReason}</span>
                </div>
              )}

              {/* Progress Bar */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-600">Overall Progress</span>
                  <span className="font-bold text-slate-900">
                    {getProgressPercentage(activeOrder.currentStage)}%
                  </span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-slate-900 to-blue-600 transition-all duration-300"
                    style={{
                      width: `${getProgressPercentage(activeOrder.currentStage)}%`,
                    }}
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <CalendarClock className="h-4 w-4 text-blue-600" />
                  <span>
                    Expected completion:{" "}
                    <strong className="text-slate-900">
                      {activeOrder.estimatedCompletionDate}
                    </strong>
                  </span>
                </div>

                <Link
                  href={`/track/${activeOrder.orderId}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Track Application
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Order History */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-900">
                  All Demo & Created Orders ({orders.length})
                </h2>
                <span className="text-xs text-slate-500">
                  Click any order to inspect or track
                </span>
              </div>

              <div className="mt-4 divide-y divide-slate-100">
                {orders.map((order) => {
                  const isSelected = order.orderId === activeOrder.orderId;
                  return (
                    <div
                      key={order.orderId}
                      className={`flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center ${
                        isSelected ? "bg-blue-50/40 -mx-3 px-3 rounded-xl" : ""
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-slate-900">
                            {order.orderId}
                          </span>
                          <span className="text-sm font-semibold text-slate-800">
                            {order.businessInfo.businessName}
                          </span>
                          <StageBadge
                            stage={order.currentStage}
                            actionRequired={order.actionRequired}
                          />
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                          Created {formatDateTime(order.createdAt)} · Fee:{" "}
                          {formatCurrency(order.servicePrice)} ·{" "}
                          {getProgressPercentage(order.currentStage)}% complete
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {!isSelected && (
                          <button
                            type="button"
                            onClick={() => setActiveOrderId(order.orderId)}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            Set Active
                          </button>
                        )}
                        <Link
                          href={`/track/${order.orderId}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                        >
                          Track
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Notifications Sidebar */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-blue-700" />
                  <h2 className="text-base font-semibold text-slate-900">
                    Recent Notifications
                  </h2>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {allNotifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => markNotificationRead(n.orderId, n.id)}
                    className={`cursor-pointer rounded-xl border p-3.5 transition-colors ${
                      n.read
                        ? "border-slate-100 bg-slate-50/50"
                        : "border-blue-200 bg-blue-50/50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-900">
                        {n.title}
                      </span>
                      {!n.read ? (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {n.message}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="font-mono">{n.orderId}</span>
                      <span>{formatDateTime(n.timestamp)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
