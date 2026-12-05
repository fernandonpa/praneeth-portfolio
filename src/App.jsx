import { lazy, Suspense } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { useIdleReady } from "./hooks/useIdleReady";

// Everything below the hero is split into its own chunks and only requested once
// the browser is idle (or the user starts interacting), so the first paint and
// the hero 3D model do not compete with them for bandwidth.
const About = lazy(() => import("./components/About"));
const Education = lazy(() => import("./components/Education"));
const Experience = lazy(() => import("./components/Experience"));
const Extracurricular = lazy(() => import("./components/Extracurricular"));
const Tech = lazy(() => import("./components/Tech"));
const Works = lazy(() => import("./components/Works"));
const Contact = lazy(() => import("./components/Contact"));
const StarsCanvas = lazy(() => import("./components/canvas/Stars"));
// import Feedbacks from "./components/Feedbacks";
// import AIAssistant from "./components/AIAssistant";

// Reserves vertical space while a chunk loads so the scrollbar and anchors stay stable.
const SectionFallback = () => <div className="min-h-screen" aria-hidden="true" />;

function App() {
  const belowTheFoldReady = useIdleReady();

  return (
    <div className="relative z-0 bg-primary">
      <div className="div bg-hero-pattern bg-cover bg-no-repeat bg-center">
        <Navbar />
        <Hero />
      </div>
      {belowTheFoldReady ? (
        <Suspense fallback={<SectionFallback />}>
          <About />
          <Education />
          <Experience />
          <Extracurricular />
          <Tech />
          <Works />
          {/* <AIAssistant /> */}
          {/* <Feedbacks /> */}
          <div className="div relative z-0">
            <Contact />
            <StarsCanvas />
          </div>
        </Suspense>
      ) : (
        <SectionFallback />
      )}
    </div>
  );
}

export default App;
