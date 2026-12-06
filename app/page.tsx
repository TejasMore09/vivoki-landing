import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

const placeholders = [
  { id: "assess", label: "Assess" },
  { id: "practice", label: "Practice" },
  { id: "learn", label: "Learn & Improve" },
  { id: "evaluate", label: "Intelligent Evaluation" },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <section className="container-page flex min-h-[calc(100svh-72px)] flex-col justify-center gap-4 bg-hero">
          <p className="text-xs font-bold tracking-[0.25em] text-accent uppercase">AI Skill Intelligence Platform</p>
          <h1 className="font-serif text-5xl tracking-tight text-navy">
            From AI readiness to <em className="text-accent">real capability.</em>
          </h1>
        </section>
        {placeholders.map((p) => (
          <section key={p.id} id={p.id} className="container-page flex min-h-[80svh] items-center border-t border-line">
            <h2 className="font-serif text-4xl text-navy">{p.label}</h2>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
