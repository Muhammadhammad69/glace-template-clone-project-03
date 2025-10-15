"use client";
import { useEffect, useState } from "react";

import { motion, AnimatePresence } from "framer-motion";
import { FaMinus, FaPlus } from "react-icons/fa6";
import { WaveComponent } from "../waveComponent";
import AOS from 'aos';
import 'aos/dist/aos.css';
export const OurStore = () => {
  const cities = [
    {
      name: "vancouver",
      text: "456 Frostbite Avenue, Vancouver, BC, V6Z 2Y9",
      number: "(604) 123-4567",
      image: "/our-store/bg-1.webp",
    },
    {
      name: "calgary",
      text: "456 Frostbite Avenue, Vancouver, BC, V6Z 2Y9",
      number: "(604) 123-4567",
      image: "/our-store/bg-2.webp",
    },
    {
      name: "ottawa",
      text: "456 Frostbite Avenue, Vancouver, BC, V6Z 2Y9",
      number: "(604) 123-4567",
      image: "/our-store/bg-3.webp",
    },
    {
      name: "montreal",
      text: "456 Frostbite Avenue, Vancouver, BC, V6Z 2Y9",
      number: "(604) 123-4567",
      image: "/our-store/bg-4.webp",
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(0);
 useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  return (
    <section>
      <div className="w-full flex flex-col lg:flex-row">
        {/* Left side: Background Image */}
        <div className="w-full lg:w-1/2 h-[558px] xs:h-[860px] lg:h-auto relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={cities[activeIndex ?? 0].image}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${cities[activeIndex ?? 0].image})`,
              }}
            />
          </AnimatePresence>
        </div>

        {/* Right side: Accordion */}
        <div className="w-full lg:w-1/2 bg-dark-blue lg:flex items-center justify-center">
          <div className="lg:max-w-[520px] lg:w-full flex flex-col items-center px-[20px] lg:px-0 bg-dark-blue m-[60px_15px] xs:m-[80px_15px] md:m-[120px_15px] gap-[25px] md:gap-[40px]">
            <h2 className="text-[50px] xs:text-[64px] md:text-[84px] lg:text-[96px] mb-[40px] text-neon-color font-bold text-center font-oswald tracking-[-0.64px] leading-[1]" data-aos="fade-up">
              Our Store
            </h2>

            {cities.map((city, i) => (
              <div
                key={i}
                onClick={() =>
                  setActiveIndex(activeIndex === i ? activeIndex : i)
                }
                className="w-full border-b-[2px] border-solid border-light-blue cursor-pointer pb-[20px] xs:pb-[24px] md:pb-[40px] mb-[16px] md:mb-[28px]"
                data-aos="fade-up"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-[20px] xs:text-[28px] md:text-[32px] font-oswald font-bold tracking-[-0.48px] leading-[1] uppercase text-light-blue">
                    {city.name}
                  </h3>
                  <motion.div className="text-white">
                    {activeIndex === i ? (
                      <FaMinus size={22} />
                    ) : (
                      <FaPlus size={22} />
                    )}
                  </motion.div>
                </div>

                <AnimatePresence>
                  {activeIndex === i && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -10 }}
                      transition={{ duration: 0.4 }}
                      className="text-light-blue mt-3 text-[16px] md:text-[20px] flex flex-col gap-3 xs:gap-5 overflow-clip font-oswald"
                    >
                      <p>{city.text}</p>
                      <p>{city.number}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave section */}
      <div className="wave-white mt-[-20px] text-white ">
        <WaveComponent />
      </div>
    </section>
  );
};

