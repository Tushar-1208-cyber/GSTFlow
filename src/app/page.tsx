"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Lock,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { useGSTFlow } from "@/context/GSTFlowContext";
import { REQUIRED_DOCUMENTS, STAGES } from "@/lib/constants";
import { formatCurrency } from "@/components/StatusBadge";

const FAQS = [
  {
    q: "Who handles my GST registration?",
    a: "Every application is reviewed and filed by an assigned qualified professional—either a Chartered Accountant (CA) or a licensed GST Practitioner (GSTP)—who checks your documents, selects appropriate HSN/SAC codes, and prepares your GST REG-01 filing.",
  },
  {
    q: "How long does GST registration typically take?",
    a: "Our illustrative turnaround window is 5–8 business days from complete document submission. Actual timelines depend on document completeness, Aadhaar authentication, and government GST portal processing. We never promise guaranteed government approval or fixed portal timelines.",
  },
  {
    q: "What happens after I place my order?",
    a: "You immediately receive a unique Order ID and access to your live tracking page. You can see every stage—from document verification to CA assignment, application preparation, ARN submission, and completion—along with clear next steps.",
  },
  {
    q: "What if one of my documents is unclear or missing?",
    a: "Our verification team or assigned professional flags the exact document with a clear reason, sends you a notification, and lets you re-upload it directly on your tracking page without starting over.",
  },
  {
    q: "Is this a live government filing portal?",
    a: "This is an interactive product prototype built for the eSahayak Product Engineer Intern assignment. All orders, documents, and certificates are stored locally in your browser's LocalStorage.",
  },
];

export default function LandingPage() {
  const { config, activeOrderId } = useGSTFlow();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700">
                <Sparkles className="h-3.5 w-3.5" />
                CA-Assisted GST Registration & Live Tracking
              </div>

              <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                Your GST Registration,{" "}
                <span className="text-blue-700">From Order to Done.</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Start your GST registration in minutes with upfront document
                guidance, review by an assigned qualified professional, and a
                real-time stage-by-stage tracker so you never wonder what is
                happening while you wait.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/apply"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700"
                >
                  Start GST Registration
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/track/${activeOrderId}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50"
                >
                  Explore Live Tracking Demo
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <UserCheck className="h-4 w-4 text-blue-600" />
                  Qualified CA / GSTP Review
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-blue-600" />
                  Est. 5–8 Business Days*
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="h-4 w-4 text-blue-600" />
                  Transparent {formatCurrency(config.servicePrice)} All-Inclusive
                </span>
              </div>
            </div>

            {/* Right Visual Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      LIVE TRACKER PREVIEW
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-white">
                      GST-2027-003 · Aarav Spice & Naturals
                    </p>
                  </div>
                  <span className="rounded-full bg-indigo-500/20 px-2.5 py-1 text-xs font-medium text-indigo-300 ring-1 ring-indigo-400/30">
                    CA Assigned
                  </span>
                </div>

                <div className="mt-5 space-y-3.5">
                  {[
                    {
                      label: "Order Placed & Reference Generated",
                      status: "done",
                      time: "Dec 06, 2:20 PM",
                    },
                    {
                      label: "All 5 KYC & Business Docs Verified",
                      status: "done",
                      time: "Dec 08, 10:00 AM",
                    },
                    {
                      label: "CA Priya Nair Assigned to Your File",
                      status: "active",
                      time: "In Progress",
                    },
                    {
                      label: "GST REG-01 Filing & ARN Generation",
                      status: "pending",
                      time: "Next Step",
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-3 rounded-xl bg-slate-800/70 px-3.5 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            item.status === "done"
                              ? "bg-emerald-500/20 text-emerald-400"
                              : item.status === "active"
                              ? "bg-blue-500/20 text-blue-300"
                              : "bg-slate-700 text-slate-400"
                          }`}
                        >
                          {item.status === "done" ? "✓" : i + 1}
                        </div>
                        <span className="text-xs font-medium text-slate-100">
                          {item.label}
                        </span>
                      </div>
                      <span className="shrink-0 text-[11px] text-slate-400">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-xs">
                  <span className="text-slate-400">
                    Want to test all 6 tracking states?
                  </span>
                  <Link
                    href="/track/GST-2027-001"
                    className="font-semibold text-blue-400 hover:text-blue-300"
                  >
                    Open Interactive Tracker →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who it's for & Service Benefits */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Built for Indian founders, sellers & growing businesses
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Whether you are launching an e-commerce store, registering a new
            LLP, or crossing the turnover threshold, GSTFlow removes the
            guesswork.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: UserCheck,
              title: "Qualified Professional Handling",
              desc: "Your application is reviewed, prepared, and filed by a verified Chartered Accountant or GST Practitioner—not an automated script.",
            },
            {
              icon: Clock,
              title: "Zero Post-Order Anxiety",
              desc: "Know exactly what stage your file is in, what was completed, what happens next, and if any action is needed from you.",
            },
            {
              icon: FileText,
              title: "Pre-Submission Document Check",
              desc: "We verify PAN, Aadhaar, address proof, and bank details upfront to reduce common GST portal rejection and clarification notices.",
            },
            {
              icon: Building2,
              title: "Who This Service Is For",
              desc: "Sole proprietors, partnerships, LLPs, OPCs, and Private Limited companies across India needing new regular GST registration.",
            },
            {
              icon: BadgeCheck,
              title: "What You Receive",
              desc: "Dedicated professional review, HSN/SAC mapping, GST REG-01 filing, Application Reference Number (ARN), and GSTIN certificate upon approval.",
            },
            {
              icon: ShieldCheck,
              title: "Clear, Honest Timelines",
              desc: "Illustrative 5–8 business day turnaround window, with realistic updates at every milestone and zero false promises.",
            },
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works (7 Stages) */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                How GSTFlow works — 7 transparent stages
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Every stage is visible in your customer dashboard and live
                tracking page.
              </p>
            </div>
            <Link
              href="/apply"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              Begin Step 1 now <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((stage) => (
              <div
                key={stage.key}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-5"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white">
                  {stage.order}
                </span>
                <h3 className="mt-3 text-sm font-semibold text-slate-900">
                  {stage.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {stage.defaultDescription}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing & Required Documents */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Pricing Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm lg:col-span-5">
            <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              Transparent Pricing
            </span>
            <h2 className="mt-4 text-2xl font-bold text-slate-900">
              Assisted GST Registration
            </h2>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl font-bold tracking-tight text-slate-900">
                {formatCurrency(config.servicePrice)}
              </span>
              <span className="text-xs font-medium text-slate-500">
                Illustrative service fee (configurable)
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Includes end-to-end document verification, CA/GSTP assignment,
              application preparation, and live status tracking.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              {[
                "Dedicated CA / Licensed GST Practitioner review",
                "5-point KYC & address proof pre-check",
                "GST REG-01 preparation & portal submission",
                "Real-time tracking timeline & notifications",
                "Clarification support if officer requests info",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/apply"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Start GST Registration
              <ArrowRight className="h-4 w-4" />
            </Link>

            <p className="mt-3 text-center text-[11px] text-slate-500">
              *Estimated turnaround 5–8 business days is illustrative and subject
              to document completeness & government processing.
            </p>
          </div>

          {/* Required Documents */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm lg:col-span-7">
            <h2 className="text-2xl font-bold text-slate-900">
              Required Documents Checklist
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Keep these 5 documents ready. You can upload them during your
              application or add any missing ones later from your tracking page.
            </p>

            <div className="mt-6 space-y-3.5">
              {REQUIRED_DOCUMENTS.map((doc, idx) => (
                <div
                  key={doc.key}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-bold text-blue-700">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {doc.label}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {doc.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50/50"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-slate-900"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-200/70 px-5 py-3.5 text-sm leading-relaxed text-slate-600">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
