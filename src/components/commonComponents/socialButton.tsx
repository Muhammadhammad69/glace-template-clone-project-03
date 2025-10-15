"use client"
import { IoLogoInstagram, IoLogoTwitter } from "react-icons/io";
import { IoLogoTiktok } from "react-icons/io5";
import { FaFacebookF } from "react-icons/fa";
import { motion } from "motion/react";
import Link from "next/link";

const MotionLink = motion.create(Link);
export const SocialButtons = () =>{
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
          className="relative flex items-center justify-center w-[40px] xs:w-[52px] h-[40px] xs:h-[52px] rounded-full overflow-hidden cursor-pointer bg-light-blue"
          whileHover="hover"
          whileTap="hover"
          initial="initial"
        >
          {/* Neon Background Layer */}
          <motion.div
            className="absolute inset-0 bg-neon-color rounded-full"
            variants={{
              initial: { scale: 0 },
              hover: {
                scale: [0, 1.1, 1],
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