import { lazy, Suspense, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";

// three.js and the 3D model are loaded after the hero text has rendered.
const ComputersCanvas = lazy(() => import("./canvas/Computers"));

const TYPED_ITEMS = [
  "Software Developer",
  "Data Engineer",
  "Machine Learning Enthusiast",
  "Data Scientist",
  "Team Leader",
];

const TYPING_SPEED_MS = 100;
const PAUSE_BEFORE_NEXT_MS = 2000;

const TypewriterText = ({ texts }) => {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);

  // One timer per tick: type a character, or once the word is complete wait
  // and move on to the next one. The text is a single string, so React updates
  // one text node instead of one animated element per character.
  useEffect(() => {
    const isComplete = length === texts[index].length;
    const timer = setTimeout(
      () => {
        if (isComplete) {
          setIndex((previous) => (previous + 1) % texts.length);
          setLength(0);
        } else {
          setLength((previous) => previous + 1);
        }
      },
      isComplete ? PAUSE_BEFORE_NEXT_MS : TYPING_SPEED_MS
    );

    return () => clearTimeout(timer);
  }, [index, length, texts]);

  return (
    <span className="inline-block text-[#915EFF] font-bold">
      {texts[index].slice(0, length)}
      <span className="typewriter-cursor ml-1" aria-hidden="true">
        |
      </span>
    </span>
  );
};

const WavingHand = () => (
  <span
    className="wave-emoji ml-[10px] text-[40px] sm:text-[50px] leading-none"
    role="img"
    aria-label="Waving hand"
  >
    👋
  </span>
);

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto">
      <div
        className={`absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}
      >
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915EFF]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>

        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className="text-[#915EFF]">Praneeth</span>{" "}
            <WavingHand />
          </h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100`}>
            I'm a <TypewriterText texts={TYPED_ITEMS} />
            <br />
            <b>
              Welcome to my portfolio, please view on desktop for an interactive
              experience!
            </b>
          </p>
        </div>
      </div>
      <br />
      <br />
      <br />

      <Suspense fallback={null}>
        <ComputersCanvas />
      </Suspense>

      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
