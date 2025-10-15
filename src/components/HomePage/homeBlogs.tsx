"use client";
import React, { useEffect } from "react";
import { Wrapper } from "../wrapper";
import Image from "next/image";
import { motion } from "motion/react";
import { Motion } from "../motion";
import { BlogCard } from "../cards/blogCard";
import blogs from "@/components/blog.json";
import { BlogCarousel } from "@/components/HomePage/blogCarousel";
import Link from "next/link";
import { slug } from "@/utils/helperFunction";
import AOS from 'aos';
import 'aos/dist/aos.css';
const MotionImage = motion.create(Image);
export const HomeBlogs = () => {
   useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  return (
    <div>
      <Wrapper>
        <div className="pt-[40px] xs:pt-[60px] md:pt-[120px] lg:pt-[160px] pb-[40px] xs:pb-[60px] md:pb-[120px] lg:pb-[160px] flex flex-col gap-[80px]">
          <div data-aos="fade-up">
            <h2 className="text-[40px] xs:text-[64px] md:text-[84px] lg:text-[96px] font-bold font-oswald text-dark-blue relative leading-[1] tracking-[-1.96px] uppercase text-center">
              SWEETAHOLIC'S PRESS
            </h2>
          </div>
          <div className="lg:hidden" data-aos="fade-up">
            <BlogCarousel value="blog" />
          </div>
          <div
            className="hidden lg:grid mx-auto grid-cols-2 items-center xl:grid-cols-3 gap-y-[80px] gap-x-[40px] xl:gap-[24px]
          mb-[20px] "
          data-aos="fade-up"
          >
            {blogs.map((blog, index) => (
              <React.Fragment key={blog.id}>
                {index < 3 && (
                  <Link href={`/single-blog/${slug(blog.title)}`}>
                    <BlogCard key={blog.id} blog={blog} />
                  </Link>
                )}
              </React.Fragment>
            ))}

            {/* <div className="group cursor-pointer overflow-hidde border-box relative"> */}

            {/* </div> */}
            {/*  */}
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

{
  /* <div className="bg-pink-color p-[12px] flex items-center justify-center  group cursor-pointer overflow-hidde border-box relative">
                {/* Wrapper to keep the image inside bounds */
}
// <div className="relative h-[400px] w-[400px] overflow-hidden ">
//   <div
//     className="h-full w-full group-hover:scale-105 transition-all duration-500 ease-in-out"
//     style={{ transformOrigin: "center center" }}
//   >
//     <Image
//       src="/blogs/img_01.webp"
//       width={400}
//       height={400}
//       alt="blog_img_01"
//       className="h-full w-full object-cover"
//     />
//   </div>
// </div>
// <div className="bg-pink-color p-[28px_32px] mx-auto flex rounded-[100px] flex-col justify-center items-center max-w-[350px] gap-[18px] absolute bottom-[-55px] ">
//   <div className="flex items-center justify-center gap-1.5">
//     <p className="text-white-color font-oswald text-[16px] uppercase">
//       March 26
//     </p>

//     <div className="w-[4px] h-[4px] rounded-full bg-white-color"></div>
//     <p className="text-white-color font-oswald text-[16px] uppercase">
//       News
//     </p>
//   </div>

//   <div className=" w-full flex flex-col items-center">
//     <h4 className="text-white-color font-oswald text-[20px] uppercase font-bold ">
//       {" "}
//       OUR NEWEST SEASONAL CREATION
//     </h4>
//     <div className="h-[2px] w-0 bg-white-color transition-all duration-500 ease-in-out group-hover:w-full"></div>
//   </div>
// </div>
//   </div> */}
