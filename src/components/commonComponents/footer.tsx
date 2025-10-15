"use client"
import React, { useEffect } from "react";
import { Wrapper } from "../wrapper";
import { Button } from "../ui/button";

import { IoLogoInstagram, IoLogoTwitter } from "react-icons/io";
import { IoLogoTiktok } from "react-icons/io5";
import { FaFacebookF } from "react-icons/fa";
import Image from "next/image";
import AOS from 'aos';
import 'aos/dist/aos.css';

import { motion } from "motion/react";
import Link from "next/link";
export const Footer = () => {

  const mainPages = [
    {
      id: 1,
      title: "Home",
      href: "/",
    },
    {
      id: 2,
      title: "Flavors",
      href: "/flavour",
    },
    {
      id: 3,
      title: "Cart",
      href: "/flavour",
    },
  ];
  const companyPages = [
    {
      id: 1,
      title: "About",
      href: "/about",

    },
    {
      id: 2,
      title: "Press",
      href: "/about"
    },
    {
      id: 3,
      title: "Contact",
      href: '/contact'
    },
  ];
  const utilitiesPages = [
    {
      id: 1,
      title: "404",
      href: '/404/k'
    },
    {
      id: 2,
      title: "Protected",
      href: '/#'
    },
    {
      id: 3,
      title: "Style Guide",
      href: '/utilities/style-guide',
      
    },
    {
      id: 4,
      title: "License",
      href: '/#'
    },
    {
      id: 5,
      title: "Changelog",
      href: '/#'
    },
  ];
   useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  return (
    <div className="bg-dark-blue overflow-hidden">
      <Wrapper>
        <div className="pt-[40px] xs:pt-[60px] md:pt-[120px] lg:pt-[160px] relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 pb-[80px] gap-[64px] lg:gap-[30px] ">
            <div data-aos="fade-up">
              <div className="text-[20px] xs:text-[31px] font-oswald font-bold text-neon-color leading-[1.25] uppercase ">
                Subscribe To Our Newsletter
              </div>
              <div className="mt-[20px] xs:mt-[48px] mb-[50px] xs:mb-[88px] relative w-full max-w-[300px] xs:max-w-[426px] ">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="bg-white-color text-dark-blue  p-[8px_4px_10px_28px] h-[48px] xs:h-[56px] rounded-[100px] text-[16px] xs:text-[20px] leading-[28px] w-full"
                />
                <Button className="absolute! top-[4px]! right-[4px]! h-[40px]! xs:h-[48px]! px-[20px]! xs:px-[32px]! rounded-[100px]! text-[16px]! font-bold bg-dark-blue text-light-blue hover:bg-neon-color hover:text-dark-blue transition-colors duration-300 ease-in-out cursor-pointer ">
                  Submit
                </Button>
              </div>
              <div >
                <FooterSocialButtons />
              </div>
            </div>
            <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-[196px_196px_196px] lg:grid-cols-3 gap-[40px] xs:gap-0">
              <div data-aos="fade-up">
                <h2 className="text-[26px] sm:text-[32px] text-neon-color font-oswald font-bold leading-[1.25] uppercase ">
                  Main Page{" "}
                </h2>
                <ul className="mt-[20px] xs:mt-[48px] text-[20px] font-oswald text-light-blue uppercase leading-[28px] flex flex-col gap-[15px] xs:gap-[32px]  ">
                  {mainPages.map((page) => (
                    <Link href={page.href} key={page.id}>
                    <li >{page.title}</li>
                    </Link>
                  ))}
                </ul>
              </div>
              <div data-aos="fade-up">
                <h2 className="text-[26px] sm:text-[32px] text-neon-color font-oswald font-bold leading-[1.25] uppercase ">
                  Company
                </h2>
                <ul className="mt-[20px] xs:mt-[48px] text-[20px] font-oswald text-light-blue uppercase leading-[28px] flex flex-col gap-[15px] xs:gap-[32px]  ">
                  {companyPages.map((page) => (
                    <Link href={page.href} key={page.id}>
                    <li >{page.title}</li>
                    </Link>
                  ))}
                </ul>
              </div>
              <div data-aos="fade-up">
                <h2 className="text-[26px] sm:text-[32px] text-neon-color font-oswald font-bold leading-[1.25] uppercase ">
                  Utilities
                </h2>
                <ul className="mt-[20px] xs:mt-[48px] text-[20px] font-oswald text-light-blue uppercase leading-[28px] flex flex-col gap-[15px] xs:gap-[32px]  ">
                  {utilitiesPages.map((page) => (
                    <Link href={page.href} key={page.id}>
                    <li >{page.title}</li>
                    </Link>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="flex flex-col xl:flex-row relative xl:bottom-[-90px] gap-[30px] xl:gap-0 pb-[26px] xl:p-0">
            <Image src={"/big_logo.webp"} width={900} height={390} alt="logo" className=" self-center xl:self-auto "/>
            <div className="text-[16px] font-oswald text-light-blue leading-[24px] self-center xl:ml-[30px]">
              © 2025 Copyright - Glace | Designed by <br />
              <span className="underline">“UIXFlow”</span>
              {" | "}
              <span className="underline">License</span>
              {" | "}
                Powered by
              <span className="underline">Webflow</span> 
            </div>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};





const MotionLink = motion.create(Link);
const FooterSocialButtons = () =>{
    const socialMediaIcons = [
        {
          id: 1,
          icon: <IoLogoInstagram />,
          href: "https://www.instagram.com/",
          label: "Instagram",
        },
        {
          id: 2,
          icon: <FaFacebookF />,
          href: "https://www.facebook.com/",
          label: "Facebook",
        },
        {
          id: 3,
          icon: <IoLogoTwitter />,
          href: "https://twitter.com/",
          label: "Twitter",
        },
        {
          id: 4,
          icon: <IoLogoTiktok />,
          href: "https://www.tiktok.com/",
          label: "Tiktok",
        },
      ];
  return (

     <div className="flex gap-4 ">
      {socialMediaIcons.map((icon) => (
        <MotionLink
          key={icon.id}
          href={icon.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={icon.label}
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
            {icon.icon}
          </motion.div>
        </MotionLink>
      ))}
    </div>
  );
}