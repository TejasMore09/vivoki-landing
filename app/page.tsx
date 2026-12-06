import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Assess } from "@/components/sections/assess/Assess";
import { Practice } from "@/components/sections/practice/Practice";
import { Hero } from "@/components/sections/hero/Hero";
import { Learn } from "@/components/sections/learn/Learn";

const placeholders = [{ id: "evaluate", label: "Intelligent Evaluation" }];

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Assess />
        <Practice />
        <Learn />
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
