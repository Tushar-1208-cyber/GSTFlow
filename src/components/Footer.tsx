import React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <span className="text-base font-bold text-slate-900">GSTFlow</span>
            </div>
            <p className="mt-3 max-w-md text-sm text-slate-600">
              Your GST Registration, From Order to Done. Assisted by qualified
              Chartered Accountants and licensed GST Practitioners with
              transparent stage-by-stage tracking.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Prototype Demo Notice: Built as a product engineering assignment.
              All orders, analytics, and certificates shown are illustrative demo
              data persisted locally in your browser.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Customer Journey
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/apply" className="hover:text-blue-700">
                  Start GST Registration
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-blue-700">
                  Customer Dashboard
                </Link>
              </li>
              <li>
                <Link href="/track/GST-2027-001" className="hover:text-blue-700">
                  Track Sample Order
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Operations & Metrics
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/professional" className="hover:text-blue-700">
                  Professional Workspace
                </Link>
              </li>
              <li>
                <Link href="/analytics" className="hover:text-blue-700">
                  4-Week Success Analytics
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 GSTFlow Prototype — eSahayak Product Engineer Intern Assignment.</p>
          <p>No government approval or guaranteed timelines are promised.</p>
        </div>
      </div>
    </footer>
  );
}
