import GlassNav from "./components/GlassNav";
import ConsoleStrip from "./components/CyberConsole";
import {
  Hero,
  Capabilities,
  Experience,
  Projects,
  Credentials,
  Contact,
} from "./components/Portfolio";

/* Dark bento portfolio with a Liquid Glass navigation layer.
   Content sits on opaque bento cards; glass is reserved for the
   floating nav and call-to-action pills (Apple's two-layer model). */

export default function App() {
  return (
    <div className="min-h-screen bg-ink">
      <GlassNav />
      <main>
        <Hero />
        <ConsoleStrip />
        <Capabilities />
        <Experience />
        <Projects />
        <Credentials />
        <Contact />
      </main>
    </div>
  );
}
