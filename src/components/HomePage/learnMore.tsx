import React from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { Wrapper } from "../wrapper";
import { HoverCarousel } from "./hoverCarousel";

export const LearnMore = () => {
  return (
    <section className="overflow-hidden">
      <div>
        <Marquee speed={30}>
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
        <div className="bg-pink-color">
          <Wrapper>
            <div className="pt-[60px] md:pt-[120px]  lg:pt-[160px] pb-[60px] md:pb-[120px] lg:pb-[160px]  ">
              <HoverCarousel type="home"/>
            </div>
          </Wrapper>
        </div>
      </div>
    </section>
  );
};
