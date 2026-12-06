"use client";

import {
  ArrowUpRight,
  BarChart3,
  ClipboardCheck,
  Download,
  FileText,
  FlaskConical,
  LayoutGrid,
  Route,
  Users,
} from "lucide-react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { AppSidebar } from "@/components/mockups/AppSidebar";
import { AppWindow } from "@/components/mockups/AppWindow";
import { MeterBar } from "@/components/mockups/MeterBar";
import { Avatar } from "@/components/ui/Avatar";
import { Chip } from "@/components/ui/Chip";
import {
  departmentById,
  departments,
  domainAverages,
  fpaCohort,
  orgKpis,
  readyPct,
  recommendations,
  topGaps,
  weakestCompanyDomain,
  type Department,
} from "@/lib/data/organization";
import { bandFor, company, domainById, domains } from "@/lib/data/persona";
import { cn } from "@/lib/cn";

const sidebarItems = [
  { id: "overview", label: "Overview", icon: <LayoutGrid /> },
  { id: "teams", label: "Teams", icon: <Users /> },
  { id: "assessments", label: "Assessments", icon: <ClipboardCheck /> },
  { id: "simulations", label: "Simulations", icon: <FlaskConical /> },
  { id: "paths", label: "Learning paths", icon: <Route /> },
  { id: "reports", label: "Reports", icon: <FileText /> },
] as const;

const fmt = (n: number) => n.toLocaleString("en-US");

/**
 * Plays an entrance once: the content stays in its final state until it is
 * about to scroll in, hides just before, then animates when actually seen.
 * Server render, reduced motion and anchor jumps all show the final state.
 */
function useEntrance(ref: RefObject<Element | null>, amount = 0.35) {
  const reduced = useReducedMotion();
  const near = useInView(ref, { once: true, margin: "0px 0px 260px 0px" });
  const seen = useInView(ref, { once: true, amount });
  return { hidden: !reduced && near && !seen, seen, reduced: Boolean(reduced) };
}

/** Counts up once when seen. Fixed width + tabular numerals, so nothing shifts. */
function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { hidden, seen, reduced } = useEntrance(ref, 0.8);
  const played = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || played.current) return;
    if (hidden) {
      el.textContent = fmt(0);
      return;
    }
    if (!seen) return;
    played.current = true;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = fmt(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [hidden, seen, reduced, value]);

  return (
    <span
      ref={ref}
      className={cn("inline-block tabular-nums", className)}
      style={{ minWidth: `${fmt(value).length}ch` }}
    >
      {fmt(value)}
    </span>
  );
}

/** Single-hue scale: lower scores are paler. Navy text stays above 4.5:1 on every step. */
function cellColor(score: number) {
  const alpha = Math.min(Math.max((score - 48) / 48, 0.07), 0.62);
  return `rgb(22 143 240 / ${alpha.toFixed(2)})`;
}

function Card({
  title,
  aside,
  className,
  children,
}: {
  title: string;
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col rounded-card border border-line bg-white p-4 sm:p-5", className)}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-[13px] font-semibold text-navy">{title}</p>
        {aside}
      </div>
      {children}
    </div>
  );
}

function Kpis() {
  const tiles: { label: string; value: number; suffix?: ReactNode; foot: ReactNode }[] = [
    {
      label: "Employees assessed",
      value: orgKpis.assessed,
      foot: <span>{departments.length} departments</span>,
    },
    {
      label: "Ready for AI rollout",
      value: orgKpis.ready,
      suffix: <span className="ml-1.5 text-[13px] font-semibold text-accent-strong">{orgKpis.readyPct}%</span>,
      foot: <MeterBar value={orgKpis.readyPct} height={4} className="mt-1 max-w-36" />,
    },
    {
      label: "Average readiness",
      value: orgKpis.averageReadiness,
      suffix: <span className="ml-1 text-[13px] font-medium text-subtle">/100</span>,
      foot: <span>{bandFor(orgKpis.averageReadiness)} · Proficient from 70</span>,
    },
    {
      label: "Simulations completed",
      value: orgKpis.simulations,
      foot: <span>{(orgKpis.simulations / orgKpis.assessed).toFixed(1)} per person</span>,
    },
  ];

  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {tiles.map((t) => (
        <li key={t.label} className="rounded-card border border-line bg-white px-4 py-3.5 sm:px-5 sm:py-4">
          <p className="text-[11px] font-medium text-subtle">{t.label}</p>
          <p className="mt-1.5 flex items-baseline">
            <CountUp
              value={t.value}
              className="font-display text-[22px] leading-none font-bold text-navy sm:text-[26px]"
            />
            {t.suffix}
          </p>
          <div className="mt-2 text-[11px] text-subtle">{t.foot}</div>
        </li>
      ))}
    </ul>
  );
}

function deptNote(d: Department) {
  return d.id === "finance"
    ? `${d.assessed} people · FP&A ${fpaCohort.segments[0].count} of ${fpaCohort.size} ready (${fpaCohort.readyPct}%)`
    : `${d.assessed} people`;
}

function Legend() {
  return (
    <div className="hidden items-center gap-2 text-[10px] text-subtle sm:flex">
      <span>50</span>
      <span
        aria-hidden="true"
        className="h-2 w-20 rounded-full"
        style={{ background: `linear-gradient(90deg, ${cellColor(50)}, ${cellColor(82)})` }}
      />
      <span>80+</span>
    </div>
  );
}

function Heatmap() {
  const ref = useRef<HTMLDivElement>(null);
  const { hidden } = useEntrance(ref, 0.3);
  const rowMotion = (i: number) => ({
    initial: false as const,
    animate: { opacity: hidden ? 0 : 1 },
    transition: hidden ? { duration: 0 } : { duration: 0.45, delay: 0.12 + i * 0.09 },
  });

  return (
    <Card title="Readiness by department" aside={<Legend />}>
      <div ref={ref}>
        {/* Tablet and up: department × domain grid. */}
        <table className="mt-4 hidden w-full table-fixed border-separate border-spacing-1 text-[12px] md:table">
          <colgroup>
            <col className="w-[30%]" />
            {domains.map((d) => (
              <col key={d.id} />
            ))}
            <col className="w-[13%]" />
          </colgroup>
          <thead>
            <tr className="align-bottom text-[10.5px] font-medium text-subtle">
              <th className="pb-1.5 text-left font-medium">Department</th>
              {domains.map((d) => (
                <th key={d.id} className="pb-1.5 font-medium">
                  <span className="block truncate">{d.short}</span>
                  {d.id === weakestCompanyDomain.id ? (
                    <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-semibold text-warn">
                      <span className="size-1.5 rounded-full bg-warn" aria-hidden="true" /> Weakest
                    </span>
                  ) : null}
                </th>
              ))}
              <th className="pb-1.5 text-right font-medium">Ready</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept, i) => (
              <motion.tr key={dept.id} {...rowMotion(i)}>
                <td className="py-0.5 pr-2">
                  <p className="truncate font-semibold text-navy">{dept.name}</p>
                  <p className="text-[10.5px] leading-snug text-subtle">{deptNote(dept)}</p>
                </td>
                {domains.map((d) => (
                  <td key={d.id} className="p-0">
                    <span
                      className="flex h-10 items-center justify-center rounded-[8px] font-semibold text-navy tabular-nums"
                      style={{ backgroundColor: cellColor(dept.scores[d.id]) }}
                    >
                      {dept.scores[d.id]}
                    </span>
                  </td>
                ))}
                <td className="text-right font-semibold text-navy tabular-nums">
                  {readyPct(dept.ready, dept.assessed)}%
                </td>
              </motion.tr>
            ))}
            <motion.tr {...rowMotion(departments.length)} className="text-[11.5px]">
              <td className="pt-2 font-medium text-subtle">Company average</td>
              {domains.map((d) => (
                <td
                  key={d.id}
                  className={cn(
                    "pt-2 text-center font-semibold tabular-nums",
                    d.id === weakestCompanyDomain.id ? "text-warn" : "text-navy",
                  )}
                >
                  {domainAverages[d.id]}
                </td>
              ))}
              <td className="pt-2 text-right font-semibold text-navy tabular-nums">{orgKpis.readyPct}%</td>
            </motion.tr>
          </tbody>
        </table>

        {/* Phones: one card per department with four small bars. */}
        <ul className="mt-4 space-y-2.5 md:hidden">
          {departments.map((dept, i) => (
            <motion.li key={dept.id} {...rowMotion(i)} className="rounded-[10px] border border-line px-3.5 py-3">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-[13px] font-semibold text-navy">{dept.name}</p>
                <p className="text-[12px] text-subtle">
                  <span className="font-semibold text-navy tabular-nums">{readyPct(dept.ready, dept.assessed)}%</span>{" "}
                  ready
                </p>
              </div>
              <p className="text-[10.5px] text-subtle">{deptNote(dept)}</p>
              <ul className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2">
                {domains.map((d) => {
                  const weak = d.id === weakestCompanyDomain.id;
                  return (
                    <li key={d.id}>
                      <div className="flex items-baseline justify-between text-[10.5px]">
                        <span className={weak ? "font-semibold text-warn" : "text-subtle"}>{d.short}</span>
                        <span className="font-semibold text-navy tabular-nums">{dept.scores[d.id]}</span>
                      </div>
                      <MeterBar value={dept.scores[d.id]} tone={weak ? "warn" : "accent"} height={4} className="mt-1" />
                    </li>
                  );
                })}
              </ul>
            </motion.li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

function TopGaps() {
  return (
    <Card title="Top gaps across the company" className="h-full">
      <ol className="mt-3 divide-y divide-line">
        {topGaps.map((gap, i) => (
          <li key={gap.title} className="flex gap-3 py-3 last:pb-0">
            <span className="font-display text-[11px] font-bold text-subtle tabular-nums">0{i + 1}</span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] leading-snug font-medium text-navy">{gap.title}</p>
              <p className="mt-1 text-[10.5px] text-subtle">
                <span className={gap.domainId === weakestCompanyDomain.id ? "font-semibold text-warn" : undefined}>
                  {domainById[gap.domainId].label}
                </span>{" "}
                · {gap.teams}
              </p>
            </div>
            <p className="shrink-0 text-right leading-tight">
              <span className="block font-display text-[16px] font-bold text-navy tabular-nums">{gap.people}</span>
              <span className="text-[10px] text-subtle">people</span>
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3 text-[11px] text-subtle">
        <span>
          <span className="font-semibold text-navy tabular-nums">{orgKpis.assessed - orgKpis.ready}</span> people still
          developing
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-accent-strong">
          All gaps <ArrowUpRight className="size-3" aria-hidden="true" />
        </span>
      </p>
    </Card>
  );
}

function Recommended() {
  return (
    <Card
      title="Recommended next"
      aside={<span className="hidden text-[11px] text-subtle sm:inline">One path per team, most urgent first</span>}
    >
      <ul className="mt-3 divide-y divide-line">
        {recommendations.map((rec) => {
          const dept = departmentById[rec.departmentId];
          const pct = readyPct(dept.ready, dept.assessed);
          return (
            <li
              key={rec.departmentId}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-3 last:pb-0 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)_minmax(0,1.2fr)_auto]"
            >
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold text-navy">{dept.name}</p>
                <p className="text-[10.5px] text-subtle">
                  {pct}% ready · {dept.assessed - dept.ready} to upskill
                </p>
              </div>
              <div className="col-span-2 row-start-2 min-w-0 sm:col-span-1 lg:col-span-1 lg:row-start-auto">
                <p className="flex items-center gap-1.5 text-[12.5px] font-medium text-navy">
                  <Route className="size-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
                  <span className="truncate">{rec.path}</span>
                </p>
                <p className="pl-5 text-[10.5px] text-subtle">Focus: {domainById[rec.domainId].label}</p>
              </div>
              <div className="col-span-2 row-start-3 flex min-w-0 items-center gap-2 sm:col-span-1 sm:col-start-2 sm:row-start-2 lg:col-span-1 lg:col-start-auto lg:row-start-auto">
                <Avatar person={rec.owner} size="sm" className="ring-0" />
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-[12px] font-medium text-navy">{rec.owner.name}</p>
                  <p className="truncate text-[10.5px] text-subtle">{rec.owner.role}</p>
                </div>
              </div>
              <span className="col-start-2 row-start-1 inline-flex items-center gap-1 justify-self-end rounded-[8px] border border-line px-2.5 py-1 text-[11px] font-semibold text-navy lg:col-start-auto lg:row-start-auto">
                Assign <ArrowUpRight className="size-3" aria-hidden="true" />
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

/** Halden Financial's admin overview. Decorative: the section describes it in text. */
export function OrgDashboard({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("select-none", className)}>
      <AppWindow
        glow
        title={<>{company.name} · Organization overview</>}
        sidebar={<AppSidebar items={sidebarItems} activeId="overview" className="hidden w-[156px] lg:flex" />}
        bodyClassName="bg-[#fafbfd]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-white px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="font-display text-[15px] font-bold text-navy">Organization overview</p>
            <p className="text-[11px] text-subtle">All departments · {fmt(orgKpis.assessed)} people assessed</p>
          </div>
          <div className="flex items-center gap-2">
            <Chip tone="neutral" icon={<BarChart3 className="size-3" aria-hidden="true" />}>
              Week 4
            </Chip>
            <span className="hidden items-center gap-1.5 rounded-[8px] border border-line px-2.5 py-1 text-[11px] font-semibold text-navy sm:inline-flex">
              <Download className="size-3" aria-hidden="true" /> Export
            </span>
          </div>
        </div>

        <div className="space-y-3 p-3 sm:space-y-4 sm:p-6">
          <Kpis />
          <div className="grid gap-3 sm:gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
            <Heatmap />
            <TopGaps />
          </div>
          <Recommended />
        </div>
      </AppWindow>
    </div>
  );
}
