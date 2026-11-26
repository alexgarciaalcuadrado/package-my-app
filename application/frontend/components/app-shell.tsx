"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import type { ReactNode } from "react";
import { useHealth } from "@/lib/store";

const navigation = [
  { href: "/", label: "Overview", icon: "◫" },
  { href: "/deployments", label: "Deployments", icon: "↗" },
  { href: "/services", label: "Services", icon: "◈" },
  { href: "/health", label: "Health", icon: "♡" },
];

function ActiveNavigation({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();
  return (
    <>
      {navigation.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={
              compact
                ? `shrink-0 rounded-lg px-3 py-2 text-xs font-medium ${
                    active
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-500 hover:bg-slate-50"
                  }`
                : `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  }`
            }
          >
            {!compact && (
              <span className="w-5 text-center text-base" aria-hidden="true">
                {item.icon}
              </span>
            )}
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

function RouteLabel() {
  const pathname = usePathname();
  return (
    <>
      {navigation.find((item) =>
        item.href === "/" ? pathname === "/" : pathname.startsWith(item.href),
      )?.label ?? "Overview"}
    </>
  );
}

function InactiveNavigation({ compact = false }: { compact?: boolean }) {
  return (
    <>
      {navigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={
            compact
              ? "shrink-0 rounded-lg px-3 py-2 text-xs font-medium text-slate-500"
              : "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-500"
          }
        >
          {!compact && (
            <span className="w-5 text-center text-base" aria-hidden="true">
              {item.icon}
            </span>
          )}
          {item.label}
        </Link>
      ))}
    </>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { data: health, error: healthError } = useHealth();
  const apiStatus = healthError
    ? "unavailable"
    : health
      ? health.status
      : "checking";
  const apiStatusStyle =
    apiStatus === "ok"
      ? "bg-emerald-50 text-emerald-800"
      : apiStatus === "unavailable"
        ? "bg-rose-50 text-rose-800"
        : "bg-amber-50 text-amber-800";
  const indicatorStyle =
    apiStatus === "ok"
      ? "bg-emerald-500"
      : apiStatus === "unavailable"
        ? "bg-rose-500"
        : "bg-amber-500";

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-64 flex-col border-r border-slate-200 bg-white px-5 py-6 lg:flex">
        <Link href="/" className="mb-10 flex items-center gap-3 px-2">
          <span className="flex size-9 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white">
            p
          </span>
          <span>
            <span className="block text-sm font-bold tracking-tight">
              Package My App
            </span>
            <span className="block text-xs text-slate-400">
              Deployment monitor
            </span>
          </span>
        </Link>

        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
          Workspace
        </p>
        <nav aria-label="Main navigation" className="space-y-1">
          <Suspense fallback={<InactiveNavigation />}>
            <ActiveNavigation />
          </Suspense>
        </nav>

        <div className="mt-auto rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <span className="size-2 rounded-full bg-amber-400" />
            Live API data
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-500">
            Services and deployment data refresh every 15 seconds.
          </p>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 flex h-[68px] items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span className="hidden sm:inline">Workspace</span>
            <span className="hidden text-slate-300 sm:inline">/</span>
            <span className="font-semibold text-slate-900">
              <Suspense fallback="Overview">
                <RouteLabel />
              </Suspense>
            </span>
          </div>
          <div
            className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${apiStatusStyle}`}
          >
            <span className={`size-1.5 rounded-full ${indicatorStyle}`} />
            API status: {apiStatus}
          </div>
        </header>
        <nav
          aria-label="Mobile navigation"
          className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2 lg:hidden"
        >
          <Suspense fallback={<InactiveNavigation compact />}>
            <ActiveNavigation compact />
          </Suspense>
        </nav>
        <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
