"use client";
import React, { useEffect } from "react";
import { Wrapper } from "../wrapper";
import Link from "next/link";
import Image from "next/image";
import AOS from 'aos';
import 'aos/dist/aos.css';
export const AboutCofounder = () => {
  const cofounders = [
    {
      name: "Anya Petrova",
      image: "/about/co-founder-2.webp",
      content: ` For me, Glace isn't just about creating delicious ice cream; it's about crafting moments of pure joy. I believe in the power of simple, high-quality ingredients to create something truly exceptional.`,
      position: "Founder",
      alt: "founder-1",
    },
    {
      name: "Liam O’Connell",
      image: "/about/co-founder-1.webp",
      content: `My vision for Glace was to redefine the ice cream experience. I wanted to push the boundaries of flavor and create something truly unique. It's about combining the art of ice cream making with a spirit of innovation.`,
      position: "Founder",
      alt: "co-founder-1",
    },
  ];
   useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  return (
    <div
      style={{
        backgroundImage: "url('/blue-sky.webp')",
      }}
      className="bg-center bg-cover bg-no-repeat"
    >
      <Wrapper>
        <div className="font-oswald py-12 xs:py-24 md:py-36 ">
          <div className="flex flex-col gap-14 md:gap-20">
            <h2 className="tracking-[-1.92px] uppercase text-[40px]  md:text-[64px] lg:text-[96px] text-center font-bold text-dark-blue " data-aos="fade-up">
              Meet Our Founders
            </h2>
            {/* <div className="flex flex-wrap items-center justify-center gap-6 box-border">
              {cofounders.map((cofounder, index) => (
                <Link
                  key={index}
                  href="/about#"
                  className="w-full sm:w-[48%] lg:w-[420px]"
                >
                  <div className="flex flex-col items-center justify-between px-3 pt-3 bg-white overflow-hidden group h-full">
                    <div
                      className="overflow-hidden relative w-full h-[392px]"
                      style={{ transformOrigin: "center center" }}
                    >
                      <Image
                        src={cofounder.image}
                        width={392}
                        height={392}
                        alt={cofounder.alt}
                        className="transition-transform duration-300 ease-in-out group-hover:scale-105 object-cover w-full h-full"
                      />
                    </div>
                    <div className="px-3 pt-10 pb-12 flex flex-col items-center font-oswald text-dark-blue uppercase">
                      <h4 className="text-[20px] font-bold leading-[1.3]">
                        {cofounder.name}
                      </h4>
                      <h6 className="text-pink-color text-[16px] pt-3 pb-6 ">
                        {cofounder.position}
                      </h6>
                      <p className="normal-case text-[18px] leading-[1.3] text-center">
                        {cofounder.content}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div> */}
            <div className="flex md:flex-row flex-col max-[768px]:items-center justify-center gap-6 box-border">
              {cofounders.map((cofounder, index) => (
                <Link key={index} href="/about#" className="max-w-full " data-aos="fade-up">
                  <div className="w-full h-full  max-w-[420px] flex flex-col items-center justify-between px-3 pt-3 bg-white overflow-hidden group ">
                    <div
                      className="overflow-hidden relative w-full h-full"
                      style={{ transformOrigin: "center center" }}
                    >
                      <Image
                        src={cofounder.image}
                        width={392}
                        height={392}
                        alt={cofounder.alt}
                        className="transition-transform duration-300 ease-in-out group-hover:scale-105"
                      />
                    </div>
                    <div className=" px-3 pt-10 pb-12 flex flex-col items-center font-oswald text-dark-blue uppercase">
                      <h4 className="text-[20px] font-bold leading-[1.3]">
                        {cofounder.name}
                      </h4>
                      <h6 className="text-pink-color text-[16px] pt-3 pb-6 ">
                        {cofounder.position}
                      </h6>
                      <p className="normal-case text-[16px] xs:text-[18px] leading-[1.3] text-center">
                        {cofounder.content}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};
