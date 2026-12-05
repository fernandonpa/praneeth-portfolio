import React, { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay, Pagination } from "swiper/modules";
import { styles } from "../styles";
import { extracurricular } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn } from "../utils/motion";
import { useMediaQuery } from "../hooks/useMediaQuery";

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import './Extracurricular.css';

const CertificationCard = ({ title, icon, type, date, points, credential }) => (
  <div className="certification-card bg-tertiary p-6 rounded-2xl w-full h-full flex flex-col justify-between no-select">
    <div>
      <div className="relative w-full h-[50px] mb-4">
        <img
          src={icon}
          alt={title}
          className="w-auto h-full object-contain no-select"
        />
      </div>
      <h3 className="text-white font-bold text-[20px] mb-2 no-select">{title}</h3>
      <p className="text-secondary text-[12px] mb-1 no-select">{type}</p>
      <p className="text-secondary text-[12px] mb-3 no-select">{date}</p>
      <ul className="list-disc ml-5 space-y-1">
        {points.slice(0, 2).map((point, index) => (
          <li
            key={`certification-point-${index}`}
            className="text-white-100 text-[12px] pl-1 tracking-wider no-select"
          >
            {point}
          </li>
        ))}
      </ul>
    </div>
    <div className="mt-4 flex justify-end no-select">
      <a
        href={credential}
        target="_blank"
        rel="noopener noreferrer"
        className="black-gradient text-secondary py-2 px-4 rounded-lg outline-none w-fit text-[12px] font-bold shadow-md shadow-primary transition-all hover:scale-105 hover:shadow-[0_0_10px_rgba(128,0,128,0.7)] no-select"
      >
        View Credential
      </a>
    </div>
  </div>
);

const Extracurricular = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
    }
  }, [isInView, mainControls]);

  return (
    <div ref={sectionRef}>
      <motion.div
        initial="hidden"
        animate={mainControls}
        variants={{
          hidden: { opacity: 0, y: -20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        }}
      >
        <p className={`${styles.sectionSubText} text-center`}>Continuous Learning</p>
      </motion.div>

      <motion.div
        initial="hidden"
        animate={mainControls}
        variants={{
          hidden: { opacity: 0, y: -20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        }}
      >
        <h2 className={`${styles.sectionHeadText} text-center`}>Certifications</h2>
      </motion.div>

      <motion.div 
        variants={fadeIn("up", "spring", 0.5, 0.75)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="mt-20 flex flex-col items-center"
      >
        <Swiper
          effect={isMobile ? undefined : 'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={1}
          spaceBetween={isMobile ? 20 : 0}
          coverflowEffect={{
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: false, // Disable slide shadows entirely
          }}
          pagination={{
            clickable: true,
          }}
          modules={[EffectCoverflow, Pagination, Autoplay]}
          className="mySwiper"
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: {
              slidesPerView: 1,
              centeredSlides: true,
            },
            768: {
              slidesPerView: 1,
              centeredSlides: true,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 3,
              centeredSlides: true,
              spaceBetween: 0,
            },
          }}
        >
          {extracurricular.map((certification, index) => (
            <SwiperSlide key={`certification-${index}`}>
              <CertificationCard {...certification} />
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Extracurricular, "extracurricular");
