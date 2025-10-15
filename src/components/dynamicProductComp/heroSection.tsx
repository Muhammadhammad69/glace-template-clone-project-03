import React from "react";

import Marquee from "react-fast-marquee";
import { WaveComponent } from "../waveComponent";

export const HeroSection = ({bgImageD, color}: {bgImageD: string, color: string}) => {
  return (
    <section className="overflow-clip">
      <div
        className="bg-center bg-cover relative w-full h-[320px] xs:h-[460px] bg-no-repeat flex flex-col"
        style={{
          backgroundImage: `url(${bgImageD})`,
        }}
      ></div>
      <div
      style={{
        color: color
      }}
      className="h-[40px] mt-[-24px]">
        <WaveComponent />
        
      </div>
    </section>
  );
};
