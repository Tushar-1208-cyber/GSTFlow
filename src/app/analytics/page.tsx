"use client";

import React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BarChart3,
  Clock,
  FileCheck2,
  Info,
  TrendingUp,
} from "lucide-react";
import { ILLUSTRATIVE_WEEKLY_ANALYTICS } from "@/lib/demo-data";

export default function AnalyticsPage() {
  const totalVisitors = ILLUSTRATIVE_WEEKLY_ANALYTICS.reduce(
    (sum, w) => sum + w.visitors,
    0
  );
  const totalOrders = ILLUSTRATIVE_WEEKLY_ANALYTICS.reduce(
    (sum, w) => sum + w.totalOrders,
    0
  );
  const totalCompletedOrders = ILLUSTRATIVE_WEEKLY_ANALYTICS.reduce(
    (sum, w) => sum + w.completedOrders,
    0
  );
  const totalDocsCompleted = ILLUSTRATIVE_WEEKLY_ANALYTICS.reduce(
    (sum, w) => sum + w.docsCompletedOrders,
    0
  );
  const pendingDocsOrders = totalOrders - totalDocsCompleted;

  const conversionRate = ((totalOrders / totalVisitors) * 100).toFixed(2);
  const docCompletionRate = ((totalDocsCompleted / totalOrders) * 100).toFixed(
    1
  );

  // Total time taken across completed orders / completed orders
  const totalDays = ILLUSTRATIVE_WEEKLY_ANALYTICS.reduce(
    (sum, w) => sum + w.avgTurnaroundDays * w.completedOrders,
    0
  );
  const avgTurnaroundDays = (totalDays / totalCompletedOrders).toFixed(1);

  const chartData = ILLUSTRATIVE_WEEKLY_ANALYTICS.map((w) => ({
    ...w,
    conversionRate: Number(((w.totalOrders / w.visitors) * 100).toFixed(2)),
    docCompletionRate: Number(
      ((w.docsCompletedOrders / w.totalOrders) * 100).toFixed(1)
    ),
    pendingDocsOrders: w.totalOrders - w.docsCompletedOrders,
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-700" />
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              4-Week Service Performance Analytics
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            The three core metrics that validate within 4 weeks whether GSTFlow
            works for customers and operations.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
          <Info className="h-3.5 w-3.5" />
          Illustrative Demo Data Only
        </span>
      </div>

      {/* Disclaimer */}
      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600 shadow-xs">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
        <span>
          <strong>Illustrative Demo Notice:</strong> All visitor counts,
          conversion percentages, and turnaround times below are simulated
          4-week benchmark figures for product evaluation—not real company
          performance.
        </span>
      </div>

      {/* 3 KPI Cards */}
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {/* Metric 1 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Metric 1 · Conversion
            </span>
            <TrendingUp className="h-4 w-4 text-blue-600" />
          </div>
          <h2 className="mt-2 text-base font-bold text-slate-900">
            Order Conversion Rate
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {conversionRate}%
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {totalOrders} orders placed / {totalVisitors.toLocaleString()} unique
            visitors
          </p>
          <div className="mt-4 rounded-xl bg-slate-50 p-3 font-mono text-[11px] text-slate-700">
            (Total Orders Placed / Unique Visitors) × 100
          </div>
        </div>

        {/* Metric 2 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              Metric 2 · Activation
            </span>
            <FileCheck2 className="h-4 w-4 text-emerald-600" />
          </div>
          <h2 className="mt-2 text-base font-bold text-slate-900">
            Document Completion Rate
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {docCompletionRate}%
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {totalDocsCompleted} complete submissions · {pendingDocsOrders}{" "}
            pending docs
          </p>
          <div className="mt-4 rounded-xl bg-slate-50 p-3 font-mono text-[11px] text-slate-700">
            (Orders w/ all docs / Total orders) × 100
          </div>
        </div>

        {/* Metric 3 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
              Metric 3 · Delivery Speed
            </span>
            <Clock className="h-4 w-4 text-indigo-600" />
          </div>
          <h2 className="mt-2 text-base font-bold text-slate-900">
            Average Turnaround Time
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {avgTurnaroundDays} days
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Across {totalCompletedOrders} completed applications
          </p>
          <div className="mt-4 rounded-xl bg-slate-50 p-3 font-mono text-[11px] text-slate-700">
            Total completion time / Completed orders
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Chart 1: Order Conversion Rate Weekly Trend */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900">
            Order Conversion Rate (% Weekly)
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Illustrative 4-week trend (unique visitors → orders placed)
          </p>
          <div className="mt-5 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} unit="%" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="conversionRate"
                  name="Conversion %"
                  stroke="#1d4ed8"
                  fill="#dbeafe"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Document Completion Rate Weekly Trend */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900">
            Document Submissions vs Pending
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Orders with all 5 documents vs pending documents
          </p>
          <div className="mt-5 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar
                  dataKey="docsCompletedOrders"
                  name="Docs Complete"
                  fill="#059669"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="pendingDocsOrders"
                  name="Docs Pending"
                  fill="#f59e0b"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Average Turnaround Time Weekly Trend */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900">
            Average Turnaround Time (Days)
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Time from order confirmation to completion
          </p>
          <div className="mt-5 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} domain={[0, 10]} unit="d" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="avgTurnaroundDays"
                  name="Avg Days"
                  stroke="#4f46e5"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Why These 3 Numbers Matter Within 4 Weeks */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-base font-bold text-slate-900">
          Why These 3 Metrics Prove Service Viability in 4 Weeks
        </h2>
        <div className="mt-4 grid gap-4 text-xs leading-relaxed text-slate-600 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="font-semibold text-slate-900">
              1. Order Conversion Rate
            </p>
            <p className="mt-1">
              Validates whether visitors understand the value proposition, trust
              the CA-assisted workflow, and complete the checkout funnel.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="font-semibold text-slate-900">
              2. Document Completion Rate
            </p>
            <p className="mt-1">
              In regulated services, drop-off happens after payment when
              customers get stuck on KYC uploads. High completion proves our
              tracking &amp; checklist UX unblocks customers.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="font-semibold text-slate-900">
              3. Average Turnaround Time
            </p>
            <p className="mt-1">
              Measures operational execution speed from order to done. Decreasing
              turnaround confirms our professional handoff and pre-verification
              workflow scales cleanly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
