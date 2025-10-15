"use client";
import React, { useEffect } from "react";
import { Wrapper } from "@/components/wrapper";
import {Button} from "@/components/ui/button"
import Marquee from "react-fast-marquee"; "react-fast-marquee"
import Image from "next/image";
import AOS from 'aos';
import 'aos/dist/aos.css';
export const ShopNow = () => {
    const logos = [
        {
            id: 1,
            image: "/logos/star.webp",
            alt: "star",
            width: 20,
            height: 20
        },
        {
            id: 2,
            image: "/logos/1.webp",
            alt: "cairo",
            width: 100,
            height: 100
        },
        {
            id: 3,
            image: "/logos/star.webp",
            alt: "star",
            width: 20,
            height: 20
        },
        {
            id: 4,
            image: "/logos/2.webp",
            alt: "leafe",
            width: 100,
            height: 100
        },
        {
            id: 5,
            image: "/logos/star.webp",
            alt: "star",
            width: 20,
            height: 20
        },
        {
            id: 6,
            image: "/logos/3.webp",
            alt: "venice",
            width: 100,
            height: 100
        },
        {
            id: 7,
            image: "/logos/star.webp",
            alt: "venice",
            width: 20,
            height: 20
        },
        {
            id: 8,
            image: "/logos/4.webp",
            alt: "venice",
            width: 100,
            height: 100
        },
        {
            id: 9,
            image: "/logos/star.webp",
            alt: "venice",
            width: 20,
            height: 20
        },
        {
            id: 10,
            image: "/logos/5.webp",
            alt: "venice",
            width: 100,
            height: 100
        },
        {
            id: 11,
            image: "/logos/star.webp",
            alt: "venice",
            width: 20,
            height: 20
        },
        {
            id: 12,
            image: "/logos/6.webp",
            alt: "venice",
            width: 100,
            height: 100
        },
        {
            id: 13,
            image: "/logos/star.webp",
            alt: "star",
            width: 20,
            height: 20
        },
        {
            id: 14,
            image: "/logos/1.webp",
            alt: "cairo",
            width: 100,
            height: 100
        },
    ]
    useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  return (
    <div className="bg-pink-color overflow-visible">
      <Wrapper>
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mt-[-95px] gap-12 lg:gap-0  ">
            <div className="relative z-[999] " data-aos="fade-right">
              <h1 className="text-[48px] xs:text-[64px] md:text-[84px] lg:text-[128px]  font-bold tracking-[-2.56px] text-neon-color leading-[1] font-oswald z-10 relative " >
                Gluten-Free
                <br />
                Ice Cream
              </h1>
              <h1 className="absolute inset-0 z-0 stroke-[40px] stroke-pink-color text-[48px] xs:text-[64px] md:text-[84px] lg:text-[128px] font-bold tracking-[-2.56px] text-neon-color leading-[1] font-oswald"
              style={{ WebkitTextStrokeWidth: "40px", WebkitTextStrokeColor: "var(--color-pink-color)",
                color: "transparent"
               }} >
 Gluten-Free
                <br />
                Ice Cream
              </h1>
            </div>
            <div className="flex items-start justify-end max-w-[456px] gap-[24px] flex-col ">
                <div className="text-neon-color text-[20px] leading-[1.4] font-oswald "   data-aos="fade-up">
                Glace is handcrafted ice cream made with passion and the finest ingredients. Enjoy the art of ice cream.
                </div>
                <Button className=" transition-colors duration-400 ease-in-out" variant={"customOne"} data-aos="fade-up">
                    Shop Now
                </Button>
            </div>
          </div>
          <div className="mt-[40px] sm:mt-[60px] md:mt-[80px] lg:mt-[120px] py-[40px] border-t-[4px] border-solid border-neon-color overflow-hidden flex items-center gap-[28px]" >
                <Marquee direction="right">
            <div className="flex items-center ">

                
                {logos.map((logo)=>(
                    <Image 
                    key={logo.id}
                    src={logo.image}
                    width={logo.width}
                    height={logo.height}
                    alt={logo.alt}
                    className="w-auto h-auto mx-[20px]"
                    />
                ))}
               
            </div>
             </Marquee>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};
