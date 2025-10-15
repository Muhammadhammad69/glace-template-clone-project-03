"use client";
import React, { useEffect } from "react";
import { Wrapper } from "../wrapper";
import { motion } from "motion/react";
import Image from "next/image";
import AOS from 'aos';
import 'aos/dist/aos.css';
const MotionImage = motion.create(Image);
export const AboutHeroSection = () => {
   useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  return (
    <div className=" flex overflow-hidden max-[479px]:h-[360px] max-[768px]:h-[420px] max-h-[560px] lg:max-h-[860px] ">
      <div className="bg-pink-color w-1/2 pt-[50px] pb-[26px] xs:pt-[120px] xs:pb-[40px]  md:pt-[160px] md:pb-[90px] lg:py-[270px] flex items-center justify-center ">
        <Wrapper>
          <div className="max-w-[791px] mx-auto leading-[1] font-oswald text-neon-color font-bold" data-aos="fade-up">
            <h1 className="tracking-[-1.92px] mb-[16px] xs:mb-[24px] md:mb-[36px] lg:mb-[56px] uppercase max-[410px]:text-[28px] text-[40px] xs:text-[48px]  md:text-[64px] lg:text-[96px] text-center ">
              The Scoop of Happiness
            </h1>
            <p className="text-[16px] md:text-[18px] lg:text-[20px] text-center font-normal ">
              Discover the passion behind our creations and how we&quot;re reshaping
              the ice cream experience.
            </p>
          </div>
        </Wrapper>
      </div>
      <div
        style={{
          backgroundImage: "url('/our-store/bg-2.webp')",
        }}
        className="w-1/2 bg-no-repeat bg-cover bg-[position:50%] relative"
      >
        <motion.div
          initial={{ y: 0, backgroundColor: "var(--color-pink-color)" }}
          animate={{ y: "100%" }}
          exit={{ y: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute left-0 bottom-0 right-0 w-full h-full z-10 bg-white-color"
        ></motion.div>
        <div className="absolute left-0 bottom-0 right-0 max-w-[64px] h-full flex flex-col " >
          {/* <Marquee direction="down"> */}
            <MotionImage
              animate = {{ y: "-70%"}}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
              src={"/straight-pink-wave.webp"}
              width={100}
              height={900}
              alt="wave"
              className="w-[36px] md:w-[42px] h-[990px] z-20"
            />
            <MotionImage
              animate = {{ y: "-70%"}}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
                
              }}
              src={"/straight-pink-wave.webp"}
              width={100}
              height={900}
              alt="wave"
              className="w-[36px] md:w-[42px] h-[1000px] z-20 mt-[-52px] "
            />
          {/* </Marquee> */}
        </div>
      </div>
    </div>
  );
};
