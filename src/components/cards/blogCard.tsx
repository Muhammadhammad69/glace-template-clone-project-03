import React from "react";
import Image from "next/image";
import { BlogType } from "@/components/type";
import { extractDatePart, truncateText } from "@/utils/helperFunction";

export const BlogCard = ({ blog }: { blog: BlogType }) => {
  return (
    <div className=" p-[12px] flex items-center justify-center  group cursor-pointer overflow-hidde border-box relative">
      {/* Wrapper to keep the image inside bounds */}
      <div className="relative  border-[10px] border-solid border-pink-color overflow-hidden ">
        <div
          className="h-full max-h-[310px] xs:max-h-[400px] group-hover:scale-105 transition-all duration-500 ease-in-out overflow-hidden"
          style={{ transformOrigin: "center center" }}
        >
          <Image
            src={blog.image}
            width={400}
            height={400}
            alt={blog.alt}
            className=" h-full lg:max-w-none "
          />
        </div>
      </div>
      <div className="bg-pink-color p-[15px_20px] xs:p-[20px_32px] mx-auto flex rounded-[100px] flex-col justify-center items-center  max-w-[350px] gap-[8px] xs:gap-[10px] md:gap-[18px] absolute bottom-[-45px] xs:bottom-[-55px] ">
        <div className="flex items-center justify-center gap-1.5">
          <p className="text-white-color font-oswald text-[16px] uppercase">
            {extractDatePart(blog.date, "month")}{" "}
            {extractDatePart(blog.date, "day")}
          </p>

          <div className="w-[4px] h-[4px] rounded-full bg-white-color"></div>
          <p className="text-white-color font-oswald text-[16px] uppercase">
            {blog.topic}
          </p>
        </div>
        <div className="group inline-block">
          <h4 className="text-white-color font-oswald text-[18px] md:text-[20px] uppercase font-bold text-center inline-block relative">
            {truncateText(blog.title, 25)}
            <div className="absolute left-0 bottom-0 h-[2px] w-0 bg-white-color transition-all duration-500 ease-in-out group-hover:w-full"></div>
          </h4>
        </div>
        
      </div>
    </div>
  );
};
