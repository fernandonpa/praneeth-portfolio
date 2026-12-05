import React from "react";
import "./App.css";
import {
  About,
  Contact,
  Education,
  Extracurricular,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
} from "./components";
// import Feedbacks from "./components/Feedbacks";
// import AIAssistant from "./components/AIAssistant"; // Import the new component

function App() {
  return (
    <div className="relative z-0 bg-primary">
      <div className="div bg-hero-pattern bg-cover bg-no-repeat bg-center">
        <Navbar />
        <Hero />
      </div>
      <About />
      <Education />
      {/* <Experience /> */}
      <Extracurricular />
      <Tech />
      <Works />
      {/* <AIAssistant /> */}
      {/* <Feedbacks /> */}
      <div className="div relative z-0">
        <Contact />
        <StarsCanvas />
      </div>
    </div>
  );
}

export default App;
