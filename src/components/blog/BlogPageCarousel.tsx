"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Wrapper } from "@/components/wrapper";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { WaveComponent } from "@/components/waveComponent";
import blogs from "@/components/blog.json";
import {extractDatePart} from "@/utils/helperFunction"
import AOS from 'aos';
import 'aos/dist/aos.css';


const blogData = [...blogs];

export const BlogPageCarousel =() => {
  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % blogData.length);
  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + blogData.length) % blogData.length);

  const blog = blogData[index];
 useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  return (
    <div className="bg-pink-color">
      <Wrapper>
        <div className="relative flex flex-col md:flex-row  justify-between overflow-hidden text-white pt-[130px] lg:pt-[160px] pb-[64px] lg:pb-[130px] gap-10 md:gap-0 ">
          {/* Left Side - Blog Info */}
          <div className="w-full md:w-1/2 max-w-[526px] flex flex-col h-full z-10 mt-0 md:mt-[36px] lg:mt-[120px] text-neon-color font-oswald" data-aos="fade-up">
            <AnimatePresence mode="wait">
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                // exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2  text-[20px] font-bold uppercase ">
                  <p>
                    {extractDatePart(blog.date, "month")}
                    {" "}
                    {extractDatePart(blog.date, "day")}
                  </p>

                  <div className="w-[4px] h-[4px] rounded-full bg-neon-color"></div>
                  <p>{blog.topic}</p>
                </div>
                <h2 className="text-[40px] xs:text-[48px] md:text-[56px] lg:text-[64px] mt-[20px] md:mt-[40px] font-bold mb-3 leading-[1] uppercase ">
                  {blog.title}
                </h2>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-3 mt-4 md:mt-8">
              <button
                className="w-[48px] xs:w-[52px] h-[48px] xs:h-[52px] bg-light-blue text-dark-blue hover:bg-neon-color flex items-center justify-center cursor-pointer rounded-full"
                onClick={prevSlide}
              >
                <FaChevronLeft size={24} />
              </button>
              <button
                className="w-[48px] xs:w-[52px] h-[48px] xs:h-[52px] bg-light-blue text-dark-blue hover:bg-neon-color flex items-center justify-center cursor-pointer rounded-full"
                onClick={nextSlide}
              >
                <FaChevronRight size={24} />
              </button>
            </div>
          </div>

          {/* Right Side - Image */}

          <div className="relative w-full md:w-1/2 h-[300px] xs:h-[530px]   md:max-h-full md:h-auto lg:h-[636px] overflow-clip z-999 " data-aos="fade-up">
            <AnimatePresence mode="wait" >
              <motion.div
                key={blog.image}
                className="absolute w-full h-full  inset-0 overflow-hidden"
              >
                {/* White overlay */}
                <motion.div
                  
                  className="absolute w-full h-full  inset-0 bg-white z-10 "
                />

                {/* Image animation */}
                <motion.div
                  initial = {{height: "0%"}}
                  animate = {{height: "100%", zIndex: 20}}
                  transition={{
                    duration: 0.8,
                    ease: "easeInOut",
                    delay: 0.3, // Wait until overlay reveal halfway done
                  }}
                  className="absolute inset-0 w-full  h-full "
                >
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    priority 
                    className="object-cover p-4 w-full h-full "
                  /> 
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Wrapper>
      <div className="text-white-color">
        <WaveComponent />
      </div>
    </div>
  );
}