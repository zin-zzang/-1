import { Navbar, Footer } from "./components/Layout";
import { Hero } from "./components/Hero";
import { Mission } from "./components/Mission";
import { Solutions } from "./components/Solutions";
import { Technology } from "./components/Technology";
import { Roadmap } from "./components/Roadmap";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <div className="relative selection:bg-accent/30 selection:text-dark">
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <Solutions />
        <Technology />
        <Roadmap />
        <Contact />
      </main>
      <Footer />

      {/* Side HUD Style Decorator */}
      <div className="fixed top-1/2 right-6 -translate-y-1/2 hidden xl:flex flex-col items-center gap-32 pointer-events-none opacity-20 z-50">
        <span className="vertical-text font-mono text-[10px] font-bold uppercase tracking-[0.5em] text-primary">Zero Waste Total Solution</span>
        <div className="w-px h-24 bg-primary" />
        <span className="vertical-text font-mono text-[10px] font-bold uppercase tracking-[0.5em] text-primary">NexCyclero Tech v1.0</span>
      </div>
    </div>
  );
}
