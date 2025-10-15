"use client";
import React, { useEffect } from "react";
import { Wrapper } from "../wrapper";
import Marquee from "react-fast-marquee";
import Image from "next/image";
import AOS from 'aos';
import 'aos/dist/aos.css';
export const HeroSection = () => {
   useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  return (
    <div className="bg-pink-color ">
      <Wrapper>
        <div className="pt-[120px] pb-[80px] md:pt-[140px] md:pb-[96px] lg:pt-[225px] lg:pb-[180px]  ">
          <h1 className="text-[40px] xs:text-[48px] md:text-[84px] lg:text-[96px] mx-auto max-w-[791px] font-oswald font-bold text-neon-color leading-[1] text-center uppercase  tracking-[-1.92px] mb-[16px] xs:mb-[24px] md:mb-[36px] lg:mb-[56px] " data-aos="fade-up">
            INUDLGE IN OUR EXQUISITE FLAVOURS
          </h1>
          <div>
            <p className="text-[16px] md:text-[18px] lg:text-[20px] font-oswald leading-[1.75] mx-auto font-normal text-neon-color text-center max-w-[444px] "data-aos="fade-up" >
              Discover a symphony of tastes, handcrafted with the finest
              ingredients. Each scoop is a journey for your taste buds.
            </p>
          </div>
        </div>
      </Wrapper>
      <div  className = "overflow-hidden relative mb-[-6px]" >
        <Marquee>
          <Image
            src={"/wave-white.webp"}
            width={2000}
            height={2000}
            alt="wave"
            className="z-50 w-[1111px] max-w-[1111px] lg:max-w-[104%]  lg:w-[1450px] h-[36px] lg:h-[45px] ml-[-45px]  one"
          />
          <Image
            src={"/wave-white.webp"}
            width={2000}
            height={2000}
            alt="wave"
            className="z-50 w-[1111px] max-w-[1111px] lg:max-w-[104%]  lg:w-[1550px] h-[36px] lg:h-[45px] ml-[-45px]"
          />
        </Marquee>
      </div>
    </div>
  );
};
