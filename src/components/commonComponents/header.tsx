"use client";

import { Wrapper } from "@/components/wrapper";
import { motion } from "motion/react";
import Image from "next/image";
import MobileHeader from "./mobileHeader";
import Link from "next/link";
import {CardMenu} from "@/components/card";
export const Header = () => {
 
  return (
    <Wrapper>
      <div className="bg-white w-full border-[3px_3px_1px] border-light-blue border-solid rounded-[100px] p-[6px_15px] xs:p-[15px_40px] mx-auto flex gap-[15px]  relative my-[24px] ">
        <div className="w-[100%] flex items-center  lg:justify-between">
          {/* <div className="flex items-center justify-center" > */}
          <div className="lg:hidden"><MobileHeader /></div>
          {/* </div> */}
          <ul className="hidden lg:flex items-center text-[18px] font-oswald font-bold text-dark-blue gap-[50px] ">
            <motion.li
              whileHover={{
                rotate: -5,
              }}
              className="cursor-pointer hover:text-pink-color "
            >
              <Link href={"/"}>Home</Link>
            </motion.li>
            <motion.li
              whileHover={{
                rotate: -5,
              }}
              className="cursor-pointer hover:text-pink-color "
            >
              <Link href={"/about"}>About</Link>
            </motion.li>
            <motion.li
              whileHover={{
                rotate: -5,
              }}
              className="cursor-pointer hover:text-pink-color "
            >
              <Link href={"/flavour"}>Flavour</Link>
            </motion.li>
          </ul>
          <ul className="hidden lg:flex items-center text-[18px] font-oswald font-bold text-dark-blue gap-[50px] ">
            <motion.li
              whileHover={{
                rotate: -5,
              }}
              className="cursor-pointer hover:text-pink-color "
            >
              <Link href={"/blogs"}>Press</Link>
            </motion.li>
            <motion.li
              whileHover={{
                rotate: -5,
              }}
              className="cursor-pointer hover:text-pink-color "
            >
              <Link href={"/contact"}>Contact</Link>
            </motion.li>
          </ul>
        </div>
        <div className="ml-[30px] flex items-center justify-center">
          <ul className="flex items-center justify-center text-[14px] xs:text-[18px] font-oswald font-bold text-dark-blue">
            
            <CardMenu />
            <div className="ml-[5px] w-[18px] h-[18px] xs:w-[24px] xs:h-[24px] bg-pink-color rounded-full font-oswald text-white-color flex items-center justify-center  text-[10px] xs:text-[12px] ">
              0
            </div>
          </ul>
        </div>
        <Link href={"/"}>
          <div className="absolute  max-[330px]:top-0 top-[-6px] xs:top-[-10px] left-[30%] sm:left-[35%] md:left-[38%] lg:left-[42%] flex ">
            <Image
              src={"/logo.webp"}
              width={200}
              height={100}
              alt="logo"
              className="max-[330px]:h-[35px]  h-[50px] xs:h-[78px] w-[90%]  sm:w-full max-w-full "
            />
            <motion.div
              animate={{
                y: [0, 20],
              }}
              transition={{
                duration: 2,
                type: "spring",
                stiffness: 200, // higher = faster bounce
                damping: 10,
                repeat: Infinity,
                // repeatType: "reverse",
              }}
              className="max-[330px]:hidden w-[12px] h-[12px] bg-pink-color rounded-full absolute bottom-[30px] top-0 xs:top-[16px] right-[3px] "
            ></motion.div>
          </div>
        </Link>
      </div>
    </Wrapper>
  );
};
