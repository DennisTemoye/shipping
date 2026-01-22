import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Tracking from "./components/Tracking";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-white dark:bg-zinc-950 font-sans text-black dark:text-white">
      <Hero />
      <Stats />
      <Tracking />
      <Services />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
