"use client";
import React, { useEffect } from "react";
import { Wrapper } from "../wrapper";
import {  motion } from "motion/react";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import AOS from 'aos';
import 'aos/dist/aos.css';
export const AboutContent = () => {
  const { ref, inView } = useInView({
    triggerOnce: true, // animation ek hi baar chale
    threshold: 0.4, // section ka 40% viewport me aane par trigger ho
  });
  const { ref: ref2, inView: inView2 } = useInView({
    triggerOnce: true, // animation ek hi baar chale
    threshold: 0.4, // section ka 40% viewport me aane par trigger ho
  });
  useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  // const { ref: ref3, inView: inView3 } = useInView({
  //   triggerOnce: true, // animation ek hi baar chale
  //   threshold: 0.4, // section ka 40% viewport me aane par trigger ho
  // });
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 100 }, // start below with no opacity
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2, // longer = smoother
        ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number], // AOS-like smooth curve
      },
    },
  };
  return (
    <div
      style={{
        backgroundImage: "url('/blue-sky.webp') ",
      }}
      className="bg-cover bg-[position:50%] bg-no-repeat "
    >
      <Wrapper>
        <div className="pt-[40px] md:pt-[160px] pb-[450px] text-dark-blue font-oswald ">
          <div
            className="flex md:flex-row flex-col justify-between  gap-10 md:gap-0 overflow-hidden"
            ref={ref}
            data-aos="fade-up"
          >
            <motion.h1
              ref={ref}
              variants={fadeUpVariant}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="text-[40px] xs:text-[48px]  md:text-[64px] lg:text-[96px] text-center md:text-left max-w-[840px] md:max-w-[60%]  z-[2] tracking-tight leading-[1]  font-bold "
            >
              OUR STORY:
              <br />
              WHERE FLAVOUR ADVENTURE BEGINS?
            </motion.h1>
            <div className="md:ml-[-64px] md:max-w-[40%] z-[1] bg-white-color p-1.5 xs:p-3 relative overflow-hidden box-border">
              <div className="overflow-hidden w-full h-full">
                <Image
                  src={"/about/img-01.webp"}
                  width={600}
                  height={600}
                  alt="img"
                  className="w-full h-full"
                />
              </div>
              <motion.div
                initial={{ y: 0 }}
                animate={inView ? { y: "100%" } : { y: 0 }}
                exit={{ y: 0 }}
                transition={{ duration: 1, ease: "easeInOut" }}
                className="absolute left-0 bottom-0 right-0 w-full h-full z-10 bg-white-color"
              ></motion.div>
            </div>
          </div>

          <div className="mt-[46px] flex flex-col lg:flex-row items-center justify-start gap-44 xs:gap-52 lg:gap-28 ">
            <div className="flex" ref={ref2}>
              <div className="z-20 max-h-[355px] max-w-[275px] mb-[-128px] mr-[-102px] mt-auto rotate-[-15deg] bg-white-color p-1.5 xs:p-3 overflow-hidden ">
                <div className="overflow-hidden w-full h-full">
                  <Image
                    src={"/about/img-02.webp"}
                    width={250}
                    height={315}
                    alt="about-img-2"
                  />
                </div>
                <motion.div
                  initial={{ y: 0 }}
                  animate={inView2 ? { y: "100%" } : { y: 0 }}
                  exit={{ y: 0 }}
                  transition={{ duration: 1, ease: "easeInOut",  }}
                  className="absolute left-0 bottom-0 right-0 w-full h-full z-12 bg-white-color"
                ></motion.div>
              </div>
              <div className="p-1.5 xs:p-3 max-w-[440px] relative bg-white-color overflow-hidden">
                <div className="w-full block">
                    <Image
                    src={"/about/img-03.webp"}
                    width={460}
                    height={500}
                    alt="about-img-03"
                    />
                </div>
                <motion.div
                  initial={{ y: 0 }}
                  animate={inView2 ? { y: "100%" } : { y: 0 }}
                  exit={{ y: 0 }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                  className="absolute left-0 bottom-0 right-0 w-full h-full z-10 bg-white-color"
                ></motion.div>
              </div>
            </div>
            <div className="max-w-[416px] text-[18px] flex flex-col gap-8 " data-aos="fade-up">
                <p>Hey there, fellow flavor explorers! At Glace, We&apos;re all about turning everyday moments into extraordinary ones, one scoop at a time. We&apos;re a team of ice cream enthusiasts, flavor fanatics, and all-around sweet treat lovers.</p>
                <p>We believe that ice cream should be fun, exciting, and downright delicious. That&apos;s why we&apos;re constantly experimenting with new and unexpected flavor combinations, using only the best ingredients we can get our hands on.</p>
                <p>From farm-fresh fruits to swirls of pure magic, we put our hearts into every scoop. So come on in, grab a spoon, and let&apos;s embark on a flavor adventure together! We promise, your taste buds will thank you.&quot;</p>
            </div>
          </div>
          <div></div>
        </div>
      </Wrapper>
    </div>
  );
};



export const AboutLogoSection = () =>{
    return(
        <div></div>
    )
}
