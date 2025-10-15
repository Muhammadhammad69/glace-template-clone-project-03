"use client";
import React from "react";
import { HeroSection } from "./heroSection";
import { Wrapper } from "../wrapper";
import { WaveComponent } from "../waveComponent";
import Image from "next/image";
import { Button } from "../ui/button";
import { FaFacebookF } from "react-icons/fa";
import { motion } from "motion/react";
import Link from "next/link";


const MotionLink = motion.create(Link);
export const StyleGuide = () => {
  const colorpalette = [
    {
      id: 1,
      colorName: "Blue",
      colorCode: "#4B23AF",
    },
    {
      id: 2,
      colorName: "Light Blue",
      colorCode: "#E0F2FF",
    },
    {
      id: 3,
      colorName: "Pink",
      colorCode: "#F85C9B",
    },
    {
      id: 4,
      colorName: "Neon Green",
      colorCode: "#E5FF54",
    },
  ];
  const textStyle = [
    {
      id: 1,
      name: "Display 1",
      size: 128,
    },
    {
      id: 2,
      name: "Display 2",
      size: 96,
    },
    {
      id: 3,
      name: "H1 Heading",
      size: 64,
    },
    {
      id: 4,
      name: "H2 Heading",
      size: 48,
    },
    {
      id: 5,
      name: "H3 Heading",
      size: 40,
    },
    {
      id: 6,
      name: "H4 Heading",
      size: 36,
    },
    {
      id: 8,
      name: "H5 Heading",
      size: 32,
    },
    {
      id: 9,
      name: "H6 Heading",
      size: 24,
    },
    {
      id: 10,
      name: "Sub Heading",
      size: 20,
    },
    {
      id: 11,
      name: "Body 1",
      size: 18,
    },
    {
      id: 12,
      name: "Body 2",
      size: 16,
    },
    {
      id: 13,
      name: "Body 3",
      size: 14,
    },
    {
      id: 14,
      name: "Caption",
      size: 12,
    },
  ];
  return (
    <>
      <HeroSection mainHeading="Style Guide" desc="Visual identity" />
      <div>
        <div className="text-white mt-[-40px]">
          <WaveComponent />
        </div>
        <Wrapper>
          <div className="py-40">
            <div>
              <div className="flex items-center gap-3 font-oswald text-dark-blue font-bold">
                <Image
                  src={"/carousel/star-blue.webp"}
                  width={40}
                  height={40}
                  alt="star"
                  className="h-[24px] w-[24px] xs:w-[40px] xs:h-full xs:max-w-full"
                />
                <h2 className="text-[24px] xs:text-[36px] md:text-[48px]">
                  Color Palette
                </h2>
              </div>
              <div className="mt-6 xs:mt-12 grid grid-cols-1 sm:grid-cols-2 md:grids-cols-3 lg:grid-cols-4 gap-6">
                {colorpalette.map((color) => (
                  <div
                    key={color.id}
                    style={{ backgroundColor: color.colorCode }}
                    className={`p-[52px_28px] font-oswald  ${
                      color.id === 2 ? "text-dark-blue" : "text-white"
                    } `}
                  >
                    <h3 className="text-[48px] font-bold leading-[1]  ">
                      {color.colorName}
                    </h3>
                    <p className="text-[20px] mt-2">{color.colorCode}</p>
                  </div>
                ))}
              </div>
              <div className="mt-30 flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-49 ">
                <div className=" flex justify-between items-center gap-3 font-oswald text-dark-blue font-bold">
                  <Image
                    src={"/carousel/star-blue.webp"}
                    width={40}
                    height={40}
                    alt="star"
                    className="h-[24px] w-[24px] xs:w-[40px] xs:h-full xs:max-w-full"
                  />
                  <h2 className="text-[24px] xs:text-[36px] md:text-[48px] uppercase">
                    Text Style
                  </h2>
                </div>
                <div className="lg:flex-1 w-full">
                  {textStyle.map((text) => (
                    <div
                      key={text.id}
                      style={{ fontSize: `${text.size}px` }}
                      className="text-dark-blue flex flex-col sm:flex-row justify-between w-full  lg:max-w-[850px]  font-oswald pb-12 border-b-[1px] border-solid border-dark-blue gap-2 leading-[1] tracking-tight"
                    >
                      <h1>{text.name}</h1>
                      <p>{text.size}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-30 flex flex-col md:flex-row items-start justify-between gap-10 md:gap-49">
                <div className=" flex justify-between items-center gap-3 font-oswald text-dark-blue font-bold">
                  <Image
                    src={"/carousel/star-blue.webp"}
                    width={40}
                    height={40}
                    alt="star"
                    className="h-[24px] w-[24px] xs:w-[40px] xs:h-full xs:max-w-full"
                  />
                  <h2 className="text-[24px] xs:text-[36px] md:text-[48px] uppercase">
                    Button
                  </h2>
                </div>
                <div className="flex-1">
                  <div className="flex gap-2 items-center">
                  <Button variant={"customOne"}>Button</Button>
                  <MotionLink
                    
                    href={"https://www.facebook.com/"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={"facebook"}
                    className="relative flex items-center justify-center w-[40px] xs:w-[52px] h-[40px] xs:h-[52px] rounded-full overflow-hidden cursor-pointer bg-neon-color"
                    whileHover="hover"
                    whileTap="hover"
                    initial="initial"
                  >
                    {/* Neon Background Layer */}
                    <motion.div
                      className="absolute inset-0 bg-light-blue rounded-full"
                      variants={{
                        initial: { scale: 0 },
                        hover: {
                          scale: [0, 1.2, 1],
                          transition: {
                            duration: 0.8,
                            ease: [0.45, 0, 0.55, 1],
                          },
                        },
                      }}
                    />

                    {/* Icon (Front Layer) */}
                    <motion.div
                      className="relative z-10  text-[20px] xs:text-[28px] flex items-center justify-center text-dark-blue"
                      variants={{
                        initial: { scale: 1 },
                        hover: {
                          scale: 1.1,

                          transition: { duration: 0.4 },
                        },
                      }}
                    >
                      <FaFacebookF />
                    </motion.div>
                  </MotionLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};
