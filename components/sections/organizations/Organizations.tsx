import { Reveal } from "@/components/motion/Reveal";
import { Accent, SectionHeader } from "@/components/ui/SectionHeader";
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
} from "@/lib/data/organization";
import { company, domains } from "@/lib/data/persona";
import { OrgDashboard } from "./OrgDashboard";

export function Organizations() {
  return (
    <section
      id="organizations"
      aria-labelledby="organizations-title"
      className="relative border-t border-line bg-white"
    >
      <div className="container-page py-20 sm:py-24 lg:py-28">
        <SectionHeader
          id="organizations-title"
          eyebrow="05 · For organizations"
          title={
            <>
              See AI readiness across <Accent>your whole organization.</Accent>
            </>
          }
          subline="One view of where every team stands, what to fix first, and who is ready for rollout."
        />

        {/* The dashboard is decorative; this is what it shows. */}
        <div className="sr-only">
          <p>
            {company.name} organization overview: {orgKpis.assessed} employees assessed, {orgKpis.ready} ready for AI
            rollout ({orgKpis.readyPct}%), average readiness {orgKpis.averageReadiness} out of 100,{" "}
            {orgKpis.simulations.toLocaleString("en-US")} simulations completed.
          </p>
          <p>
            Readiness by department:{" "}
            {departments
              .map(
                (d) =>
                  `${d.name}, ${readyPct(d.ready, d.assessed)}% ready (${domains.map((dom) => `${dom.short} ${d.scores[dom.id]}`).join(", ")})`,
              )
              .join("; ")}
            . Company averages: {domains.map((dom) => `${dom.label} ${domainAverages[dom.id]}`).join(", ")}. The weakest
            domain is {weakestCompanyDomain.label}. In Finance, the {fpaCohort.name} has {fpaCohort.segments[0].count}{" "}
            of {fpaCohort.size} analysts ready ({fpaCohort.readyPct}%).
          </p>
          <p>Top gaps: {topGaps.map((g) => `${g.title} (${g.people} people)`).join("; ")}.</p>
          <p>
            Recommended next:{" "}
            {recommendations
              .map((r) => `${departmentById[r.departmentId].name}: ${r.path}, owned by ${r.owner.name}`)
              .join("; ")}
            .
          </p>
        </div>

        <Reveal className="mx-auto mt-12 max-w-[1160px] lg:mt-16">
          <OrgDashboard />
        </Reveal>
      </div>
    </section>
  );
}
