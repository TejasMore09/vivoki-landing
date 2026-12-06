import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Assess } from "@/components/sections/assess/Assess";
import { FinalCta } from "@/components/sections/cta/FinalCta";
import { Evaluate } from "@/components/sections/evaluate/Evaluate";
import { Faq } from "@/components/sections/faq/Faq";
import { Organizations } from "@/components/sections/organizations/Organizations";
import { Hero } from "@/components/sections/hero/Hero";
import { Learn } from "@/components/sections/learn/Learn";
import { Practice } from "@/components/sections/practice/Practice";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top" tabIndex={-1} className="outline-none">
        {/* tabIndex lets the skip link move focus here, past the nav. */}
        <Hero />
        <Assess />
        <Practice />
        <Learn />
        <Evaluate />
        <Organizations />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
