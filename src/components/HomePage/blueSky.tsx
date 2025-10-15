"use client";
import React, { useEffect } from "react";
import { Wrapper } from "@/components/wrapper";
import Image from "next/image";
import { CarouselOne } from "./carouselOne";
import Marquee from "react-fast-marquee";
import AOS from 'aos';
import 'aos/dist/aos.css';
export const BlueSky = () => {
   useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  return (
    <div className="overflow-clip ">
      <div className="bg-no-repeat bg-cover bg-center bg-[url('/blue-sky.webp')]">
        <Wrapper>
          <div className="mb-[50px]">
            <div className="flex items-center justify-center w-full flex-col " data-aos="flip-down">
              <Image
                src={"/Main-Flavour-Image.webp"}
                width={668}
                height={668}
                alt="Main Flavour Image"
                className="max-w-[520px] md:max-w-[668px] w-full"
              />
            </div>
            <div>
              <CarouselOne />
            </div>
          </div>
        </Wrapper>
        <div className="flex h-[42px]  overflow-hidden  ">
          <Marquee speed={30}>
            <Image
              src={"/blue-wave.webp"}
              width={1400}
              height={45}
              alt="wave"
              className="mb-[-3px]"
            />
            <Image
              src={"/blue-wave.webp"}
              width={1400}
              height={45}
              alt="wave"
              className="mb-[-3px]"
            />
          </Marquee>
        </div>
      </div>
    </div>
  );
};
