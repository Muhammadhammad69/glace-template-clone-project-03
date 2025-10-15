"use client";
import React, { useState } from "react";
import {
  Menu,
  X,
} from "lucide-react";
import { motion } from "motion/react";

export function CardMenu() {
 const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
        <motion.li
              onClick={() => setIsOpen(!isOpen)}
              whileHover={{
                rotate: -5,
              }}
              className="cursor-pointer hover:text-pink-color "
            >
              Cart
            </motion.li>
      {/* Slideable Menu */}
      <div
        className={` fixed top-0 right-0 min-h-screen w-[80%] sm:w-[50%] lg:w-[40%] rounded-l-[40px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out  py-20 px-4 xs:px-7 lg:px-12 ${
          isOpen ? "translate-x-0 " : "translate-x-full"
        }`}
      >
        {/* Menu Header */}
        <div className="flex items-center justify-between   font-oswald">
          <h2 className="text-[24px] xs:text-[32px] md:text-[48px] font-bold text-dark-blue">
            Your Cart{" "}
          </h2>
          <div
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center justify-center rounded-full bg-dark-blue w-[32px] xs:w-[48px] h-[32px] xs:h-[48px] hover:bg-opacity-20 transition-colors duration-200 cursor-pointer  "
            aria-label="Close menu"
          >
            <X
              size={28}
              className="text-neon-color hover:rotate-z-[180deg] transition-all delay-300 duration-300 "
              strokeWidth={2}
            />
          </div>
        </div>
        <p className="font-oswald text-[14px] py-24 flex items-center justify-center text-[#333333]">
          No Item Found
        </p>
      </div>
    </div>
  );
}