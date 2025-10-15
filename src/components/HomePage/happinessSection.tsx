"use client";
import React, { useEffect } from "react";
import { Wrapper } from "@/components/wrapper";
import Image from "next/image";

import { motion } from "framer-motion";
import AOS from 'aos';
import 'aos/dist/aos.css';
export const HappinessSection = () => {
   useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  return (
    <div className="bg-[#e0f2ff] overflow-clip">
      <Wrapper>
        <div className="flex items-center justify-center relative bg-[#e0f2ff]">
          <motion.div
            animate={{ x: ["0%", "-50%"] }} // move left continuously
            transition={{
              duration: 25, // speed control
              ease: "linear",
              repeat: Infinity,
            }}
             className="flex w-[200%] absolute inset-0"
          >
            <div className="bg-[url('/bg-home.webp')]  w-full h-full bg-cover bg-no-repeat bg-[position:0_0]  "></div>
          </motion.div>
          {/* <div className="bg-[url('/bg-home.webp')] absolute inset-[0%_auto_0%_0%] w-full bg-cover bg-no-repeat bg-[position:0_0]  "></div> */}

          <div></div>
          <div className="pt-[160px] flex items-center justify-center flex-col w-full gap-6">
            <div className="max-w-[564px] z-[1]" data-aos="fade-up">
              <h2 className="text-[40px] xs:text-[64px] md:text-[84px] lg:text-[96px] leading-[1] font-oswald font-bold text-dark-blue tracking-[-1.96px] text-center ">
                The Scoop Of Happiness
              </h2>
            </div>
            <div className="flex flex-col items-center justify-between max-w-[520px] md:max-w-[668px] w-full h-[520px] md:h-[668px] rounded-[50%] bg-[#cce9ff] z-3 max-[310px]:p-[40px_39px] max-[345px]:p-[40px_57px] max-[425px]:p-[40px_76px]   p-[40px_92px]  xs:p-[76px_62px] md:py-[105px] md:px-[114px] mb-[-260px] md:mb-[-334px] relative " data-aos="flip-up">
              <div className="flex flex-col items-end gap-1 xs:gap-4 md:gap-8">
                <p className="text-[14px] md:text-[18px] font-oswald text-dark-blue text-center ">
                  Hey there, fellow flavor adventurers!
                  <span className="font-medium font-oswald text-pink-color ">
                    {" "}
                    At Glace
                  </span>
                  , we&apos;re not just making ice cream, we&apos;re crafting little
                  pockets of pure joy. We believe life&apos;s too short for boring
                  desserts, so we&apos;re mixing up wild and wonderful flavors
                  that&apos;ll make your tastebuds do a happy dance.
                </p>
                <Image
                  src={"/author.webp"}
                  width={100}
                  height={100}
                  alt="author"
                  className="h-[48px] max-[425px]:hidden"
                />
              </div>
            </div>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};
