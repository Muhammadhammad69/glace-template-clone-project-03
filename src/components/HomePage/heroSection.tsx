"use client";
import React, { useEffect, useState } from "react";
import { motion, useAnimation, useScroll, useTransform } from "motion/react";
import { Header } from "@/components/commonComponents/header";
import Image from "next/image";
import Marquee from "react-fast-marquee";
const MotionImage = motion.create(Image);
export const HeroSection = () => {
  const { scrollYProgress } = useScroll();
  const controls1 = useAnimation();
  const controls2 = useAnimation();

  useEffect(() => {
    let cancelled = false;
    async function sequence() {
      while (!cancelled) {
        // 🟦 Step 1: Image 2 rotates]
        await controls1.start({
          rotateZ: 8,
          transition: { duration: 5, ease: "easeInOut" },
        })
        await new Promise((res) => setTimeout(res, 500));
        await controls2.start({
          rotateZ: [0,8,0],
          transition: { duration: 5, ease: "easeInOut" },
        })
        await new Promise((res) => setTimeout(res, 500));
        await controls1.start({
            rotateZ: [8,-8,8],
            transition: { duration: 5, ease: "easeInOut" },
        })
        await new Promise((res) => setTimeout(res, 500));
        await controls2.start({
          rotateZ: [0,8,0],
          transition: { duration: 4 },
        })
        await new Promise((res) => setTimeout(res, 500));
      }
    }
    sequence();
    return () => {
    cancelled = true;
  };
  }, [controls1, controls2]);
  // When scrolling → move from -50px to +50px on X-axis
  const x = useTransform(scrollYProgress, [0, 0.1], ["0%", "100%"]);
  const y = useTransform(scrollYProgress, [0, 0.1], ["0%", "-50%"]);
  const y1 = useTransform(scrollYProgress, [0, 0.1], ["0%", "50%"]);
  const xminus = useTransform(scrollYProgress, [0, 0.1], ["0%", "-60%"]);
  return (
    <section className="overflow-hidden">
      <div className="h-[300px] sm:h-[360px] md:h-[580px] lg:h-[685px] w-full bg-[#ece1d1] relative overflow-hidden mb-[-30px] ">
        <div className="absolute z-20 w-full">
          <Header />
        </div>
        <motion.div
          className="absolute bg-no-repeat w-full h-full bg-cover"
          style={{y:y1, backgroundImage: "url(/3.webp)" }}
        ></motion.div>
        <motion.div
          style={{x:xminus,y:y1, backgroundImage: "url(/bg-four.webp)" }}
          className="absolute bg-no-repeat bg-cover z-10 h-full w-full bg-[position:0px_0px] inset-0 "
        ></motion.div>
        <motion.div
          animate={controls1}
          style={{
            x,
            y,
            backgroundImage: "url('/1.webp')",
            transformStyle: "preserve-3d",
            willChange: "transform",
          }}
          className="absolute bg-no-repeat w-full h-full bg-cover "
        ></motion.div>

        <motion.div
          animate={controls2}
          
          style={{
            x,
            y,
            backgroundImage: "url('/2.webp')",
            transformStyle: "preserve-3d",
            willChange: "transform",
          }}
          className="absolute bg-no-repeat w-full h-full bg-cover "
        ></motion.div>

        <motion.div
          style={{y: y1, backgroundImage: "url('/5.webp')" }}
          className="absolute bg-no-repeat w-full h-full bg-cover "
        ></motion.div>
        <motion.div
          style={{y:y1, backgroundImage: "url('/6.webp')" }}
          className="absolute bg-no-repeat w-full h-full  bg-cover "
        ></motion.div>
      </div>
      <div className="h-[42px] mb-[-6px] z-20 flex items-start justify-start   overflow-hidden relative">
          <Marquee>
          <Image
            src={"/wave.png"}
            width={2000}
            height={2000}
            alt="wave"
            className="z-50 w-[1111px] max-w-[1111px] lg:max-w-[104%]  lg:w-[1450px] h-[36px] lg:h-[45px] ml-[-45px]  one"
          />
          <Image
            
            src={"/wave.png"}
            width={2000}
            height={2000}
            alt="wave"
            className="z-50 w-[1111px] max-w-[1111px] lg:max-w-[104%]  lg:w-[1550px] h-[36px] lg:h-[45px] ml-[-45px]"
          />
        
        </Marquee>
      </div>
    </section>
  );
};
