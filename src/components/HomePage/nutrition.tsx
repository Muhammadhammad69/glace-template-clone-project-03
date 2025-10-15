"use client";
import React, { useEffect } from "react";
import { Wrapper } from "../wrapper";
import Image from "next/image";
import { motion } from "motion/react";
const MotionImage = motion(Image);
import AOS from 'aos';
import 'aos/dist/aos.css';
export const Nutrition = () => {
   useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  return (
    <div className = "overflow-hidden">
      <Wrapper>
        <div className="pt-[40px] xs:pt-[60px] md:pt-[120px] lg:pt-[160px] w-full ">
          <div className="mb-[36px] flex items-center justify-center flex-col ">
            <h2 className="text-[40px] xs:text-[64px] md:text-[84px] lg:text-[96px] font-bold font-oswald text-dark-blue relative leading-[1] tracking-[-1.96px] uppercase text-center" data-aos="fade-up">
              The Glace&apos;s Nutrition
            </h2>
            <div className="sm:hidden max-w-[80%] pt-[50px]" data-aos="fade-up">
                <p className ="font-oswald text-[16px] sm:text-[20px] text-center text-dark-blue leading-[1.4] font-[400] " >At Glace, we believe in savoring every moment. While ice cream is a treat, we also understand the importance of balance</p>
              </div>
          </div>
          <div className="flex justify-center xs:justify-between lg:justify-center items-start w-full relative pb-[64px] md:pb-[118px] " data-aos="fade-up">
            <div className="left-0 bottom-0 absolute lg:relative w-[318px] h-[286px] md:w-[475px] lg:w-[345px] md:h-[371px]  mr-0  md:mr-[-112px] mb-[40px] z-[2] mt-auto ">
              <div className="flex flex-col items-center justify-center bg-pink-color gap-[14px] border-[10px] md:border-[20px] border-solid border-[#ffffff40] w-[104px] md:w-[146px] h-[104px] md:h-[146px] rounded-full absolute top-[40px] left-[15px] xs:top-0 xs:right-0 lg:right-auto xs:left-0 md:left-auto lg:left-[65px] uppercase ">
                <h4 className="font-oswald text-[18px] md:text-[24px] text-neon-color  leading-[1] " >100mg</h4>
                <p className="font-oswald text-[12px] text-neon-color  leading-[1] ">Calcium</p>
              </div>
              <div className="flex flex-col items-center justify-center bg-pink-color gap-[14px] border-[10px] md:border-[20px] border-solid border-[#ffffff40] w-[124px] md:w-[170px] h-[124px] md:h-[170px] rounded-full absolute bottom-0 md:bottom-[70px] lg:bottom-0 uppercase ">
                <h4 className="font-oswald text-[20px] md:text-[32px] text-neon-color  leading-[1] font-bold " >3 gram</h4>
                <p className="font-oswald text-[12px] text-neon-color  leading-[1] ">Vitamin D</p>
              </div>
              <div className="flex flex-col items-center justify-center bg-pink-color gap-[14px] border-[10px] md:border-[20px] border-solid border-[#ffffff40] w-[124px] xs:w-[130px] md:w-[175px] h-[124px] xs:h-[130px] md:h-[175px] rounded-full absolute top-[90px] left-[125px] xs:left-auto xs:top-[40px] md:top-auto md:bottom-[35px] lg:bottom-[80px] xs:right-0 md:right-[45px] lg:right-0 uppercase">
                 <h4 className="font-oswald text-[20px] md:text-[32px] text-neon-color  leading-[1] font-bold " >0.1 mcg</h4>
                <p className="font-oswald text-[12px] text-neon-color  leading-[1] ">Protein</p>
              </div>
            </div>

            <div className="relative">
              <Image
                src={"/image-107.webp"}
                width={1000}
                height={1000}
                alt=""
                className="h-[380px] md:h-[575px] lg:h-[700px] w-auto"
              />
            </div>
            <div className="mt-[60px] relative hidden sm:block">
              <div className=" max-w-[307px]" data-aos="fade-up">
                <p className ="font-oswald text-[20px] text-dark-blue leading-[1.4] font-[400] " >At Glace, we believe in savoring every moment. While ice cream is a treat, we also understand the importance of balance</p>
              </div>
            </div>
            <MotionImage
            initial = {{
              rotateZ: 0  
            }}
            animate = {
              {
                rotateZ: [ 50, -50, 50]
              }
            }
            transition={{
              
              duration: 45,
              repeat: Infinity
            }}
            src={"/scoop.webp"}
            height={1000}
            width={556}
            alt="Scoop"
            className="max-w-auto absolute w-auto h-[500px] xs:h-[720px] md:h-[980px] top-[100px] md:top-[220px] right-[34px] md:right-[144px]"
            />
          </div>
        </div>
      </Wrapper>
    </div>
  );
};
