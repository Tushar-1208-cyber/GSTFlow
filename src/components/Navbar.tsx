"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Briefcase,
  BarChart3,
  CheckCircle2,
  FileCheck2,
  LayoutDashboard,
  Menu,
  RotateCcw,
  ShieldCheck,
  X,
} from "lucide-react";
import { useGSTFlow } from "@/context/GSTFlowContext";

export function Navbar() {
  const pathname = usePathname();
  const { orders, activeOrderId, resetDemoData } = useGSTFlow();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resetToast, setResetToast] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const unreadCount = mounted
    ? orders.reduce(
        (sum, o) => sum + o.notifications.filter((n) => !n.read).length,
        0
      )
    : 0;
  const resolvedOrderId = mounted ? activeOrderId : "GST-2027-001";

  const navLinks = [
    { href: "/", label: "Home", icon: ShieldCheck },
    { href: "/apply", label: "Register GST", icon: FileCheck2 },
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    {
      href: `/track/${resolvedOrderId}`,
      label: "Track Order",
      icon: CheckCircle2,
      matchPrefix: "/track",
    },
    { href: "/professional", label: "Pro Workspace", icon: Briefcase },
    { href: "/analytics", label: "Analytics", icon: BarChart3 },
  ];

  const handleReset = () => {
    resetDemoData();
    setResetToast(true);
    setTimeout(() => setResetToast(false), 2600);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-slate-900 to-blue-700 text-white shadow-sm">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-slate-900">
              GSTFlow
            </span>
            <span className="hidden text-[10px] font-medium text-slate-500 sm:block">
              Smart GST Registration
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = item.matchPrefix
              ? pathname.startsWith(item.matchPrefix)
              : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/dashboard"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            title="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={handleReset}
            className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition-colors hover:bg-slate-50 sm:inline-flex"
            title="Reset demo orders and LocalStorage data"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
            Reset Demo
          </button>

          <Link
            href="/apply"
            className="hidden rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 sm:inline-flex"
          >
            Start Registration
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = item.matchPrefix
                ? pathname.startsWith(item.matchPrefix)
                : pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-2 flex items-center gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => {
                  handleReset();
                  setMobileOpen(false);
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Demo
              </button>
              <Link
                href="/apply"
                onClick={() => setMobileOpen(false)}
                className="flex flex-1 items-center justify-center rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white"
              >
                Start Registration
              </Link>
            </div>
          </div>
        </div>
      )}

      {resetToast && (
        <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800 shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          Demo data reset to initial 5 sample orders.
        </div>
      )}
    </header>
  );
}
