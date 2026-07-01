import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Manifesto from "./components/Manifesto";
import Trajectory from "./components/Trajectory";
import Method from "./components/Method";
import Dialogue from "./components/Dialogue";

export default function App() {
  return (
    <div className="relative min-h-screen w-full bg-[#07070a] text-[#efece4] antialiased">
      <div className="grain" />
      <CustomCursor />
      <ScrollProgress />
      <Nav />

      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <Trajectory />
        <Marquee />
        <Method />
        <Dialogue />
      </main>
    </div>
  );
}
