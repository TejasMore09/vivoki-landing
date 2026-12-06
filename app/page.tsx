import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Assess } from "@/components/sections/assess/Assess";
import { Practice } from "@/components/sections/practice/Practice";
import { Hero } from "@/components/sections/hero/Hero";

const placeholders = [
  { id: "learn", label: "Learn & Improve" },
  { id: "evaluate", label: "Intelligent Evaluation" },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Assess />
        <Practice />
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
