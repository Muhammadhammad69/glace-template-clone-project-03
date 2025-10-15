"use client";

import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-cards";
import { EffectCards } from "swiper/modules";
import Image from "next/image"; // only if you’re using Next.js
import { Button } from "../ui/button";
import { motion } from "motion/react";
import AOS from 'aos';
import 'aos/dist/aos.css';

const slides = [
  {
    id: 1,
    image: "/carousel/bg-one.webp",
    title: "Finest Premium Ingredients",
  },
  { id: 2, image: "/carousel/bg-two.webp", title: "Unique Flavor Creations" },
  {
    id: 3,
    image: "/carousel/bg-three.webp",
    title: "Handcrafted With Passion",
  },
];

export const HoverCarousel = ({type}: {type: "home" | "about"}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const swiperRef = useRef<any>(null);

  // Function to handle hover
  const handleHover = (index: number) => {
    setActiveIndex(index);
    if (swiperRef.current) {
      swiperRef.current.slideTo(index);
    }
  };
 useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  return (
    <section className=" flex flex-col lg:flex-row justify-between xs:items-center  overflow-hidden  lg:pr-20 gap-[64px] lg:gap-0">
      {/* LEFT SIDE TEXT */}
      <div className="text-white space-y-4 xs:space-y-[24px] sm:space-y-[36px]">
        {slides.map((slide, index) => (
          <motion.div
            initial={{ x: 0, opacity: 0.8 }}
            animate={{
              opacity: activeIndex === index ? 1 : 0.6,
            }}
            whileHover={{ x: 15 }}
            transition={{ duration: 0.3 }}
            key={slide.id}
            className="flex gap-[20px] items-center justify-start overflow-hidden "
            data-aos="fade-up"
          >
            {activeIndex === index && (
              <motion.div
                initial={{ x: 0, scale: 1, opacity: 0 }}
                animate={{
                  opacity: 1,
                }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src={type === "home"? "/carousel/star.webp" : "/carousel/star-blue.webp"}
                  width={40}
                  height={40}
                  alt="star"
                  className="h-[24px] w-[24px] xs:w-[40px] xs:h-full xs:max-w-full"
                />
              </motion.div>
            )}
            <motion.h2

              className={`text-[24px] xs:text-[36px] md:text-[48px] font-oswald tracking-[-0.48px] uppercase leading-[42px] font-extrabold transition-all duration-300 cursor-pointer ${type === "home"? "text-neon-color " : "text-dark-blue"}`}
              onMouseEnter={() => handleHover(index)}
            >
              {slide.title}
            </motion.h2>
          </motion.div>
        ))}

        <Button data-aos="fade-up" variant={"customOne"} className={`xs:mt-8 transition-color ease-in-out duration-300 uppercase
          ${type === "about" && "bg-dark-blue! text-neon-color! hover:bg-neon-color! hover:text-dark-blue! "}
          `}>
          Learn More
        </Button>
      </div>

      {/* RIGHT SIDE IMAGE SWIPER */}
      <div className="relative max-[479px]:mx-auto w-[250px] xs:w-[300px] md:w-[400px] lg:w-[450px] " data-aos="fade-up">
        <Swiper
          effect="cards"
          grabCursor={true}
          modules={[EffectCards]}
          className="mySwiper"
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          initialSlide={activeIndex}
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={slide.id} className={`rounded-3xl ${
                  activeIndex === index
                    ? "brightness-100 "
                    : "brightness-75 opacity-0.3!"
                }`}>
              <div
                className={`max-h-[556px] overflow-hidden   transition-all duration-500 ${type === "home"? "bg-pink-color": "bg-white-color"}  `}
                
              >
                <Image
                  src={slide.image}
                  alt={slide.title}
                  width={500}
                  height={500}
                  className="w-full h-auto object-cover "
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}