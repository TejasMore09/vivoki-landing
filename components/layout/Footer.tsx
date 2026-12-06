import { links, sectionLinks } from "@/lib/links";
import { Wordmark } from "./Wordmark";

const vivokiLinks = [
  { label: "Take the free assessment", href: links.assessment },
  { label: "Book a demo", href: links.demo },
  { label: "For organizations", href: links.organizations },
  { label: "Sign in", href: links.signIn },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Wordmark withParent />
          <p className="mt-4 text-sm leading-relaxed text-body">
            The AI skill intelligence platform that assesses your people, lets them practice real work, closes gaps with
            an AI tutor and verifies readiness with evidence.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-bold tracking-[0.18em] text-navy uppercase">Platform</h2>
          <ul className="mt-4 space-y-2.5">
            {sectionLinks.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-sm text-body transition-colors hover:text-navy">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold tracking-[0.18em] text-navy uppercase">Get started</h2>
          <ul className="mt-4 space-y-2.5">
            {vivokiLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-body transition-colors hover:text-navy"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 IWIL Ignite. All rights reserved.</p>
          <p>Concept redesign by Tejas More · illustrative data</p>
        </div>
      </div>
    </footer>
  );
}
