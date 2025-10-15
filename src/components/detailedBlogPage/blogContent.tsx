"use client";
import React, { useEffect } from "react";
import { Wrapper } from "../wrapper";
import Image from "next/image";
import { SocialButtons } from "../commonComponents/socialButton";
import { BlogType } from "../type";
import {extractDatePart} from "@/utils/helperFunction"
import AOS from 'aos';
import 'aos/dist/aos.css';
export const BlogContent = ({blog}:{blog:BlogType}) => {
     useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  return (
    <div className=" overflow-clip ">
      <Wrapper>
        <div className="pb-[80px] md:pb-[160px] w-full max-w-[795px] mx-auto ">
          <div className="flex flex-col mb-[24px] xs:mb-[40px] mt-[-60px]  xs:mt-[-80px] gap-8 items-center justify-center ">
            <div className="relative z-[999] " data-aos="fade-up">
              <h1 className="text-dark-blue text-[40px] xs:text-[64px] md:text-[84px] lg:text-[96px]   font-bold tracking-[-2.56px]  leading-[1] font-oswald z-10 relative uppercase text-center">
                {blog.title}
              </h1>
              <h1
                className="absolute inset-0 z-0 stroke-[40px]  text-[40px] xs:text-[64px] md:text-[84px] lg:text-[96px]  font-bold tracking-[-2.56px]  leading-[1] uppercase font-oswald text-center"
                style={{
                  WebkitTextStrokeWidth: "30px",
                  WebkitTextStrokeColor: "white",
                  color: "transparent",
                }}
              >
                {blog.title}
              </h1>
            </div>
          </div>
          <div className="text-pink-color flex items-center justify-center gap-1.5 font-oswald text-[16px] uppercase" data-aos="fade-up">
            <p>
              {extractDatePart(blog.date, "month")}
              {" "}
              {extractDatePart(blog.date, "day")}
              </p>

            <div className="w-[4px] h-[4px] rounded-full bg-pink-color"></div>
            <p>{blog.topic}</p>
          </div>
          <div className="max-w-[636px] mx-auto mt-[48px] xs:mt-[64px] md:mt-[80px] ">
            <div className="text-[14px] xs:text-[16px] font-oswald leading-[1.5] text-dark-blue ">
              <p data-aos="fade-up">
                At Glace, we believe that the secret to truly exceptional ice
                cream lies not just in the recipes, but in the very foundation
                of what we use: our ingredients. We&apos;re passionate about creating
                flavors that sing, textures that delight, and an overall
                experience that leaves you wanting more. To achieve this, we go
                the extra mile to source the absolute finest ingredients, and
                today, we&apos;re taking you behind the scenes to show you just how
                we do it.
              </p>
              <h2 className= "mt-[24px] xs:mt-[36px] lg:mt-[48px] md:mt-[80px] mb-[18px] xs:mb-[28px] text-[22px] xs:text-[24px] md:text-[32px] font-bold leading-[1] " data-aos="fade-up">
                The Importance of Quality
              </h2>
              <p data-aos="fade-up">
                For us, &quot;quality ingredients&quot; isn&apos;t just a buzzword - it&apos;s a
                core principle that guides every decision we make. We understand
                that the freshness and caliber of our ingredients directly
                impact the final taste and texture of our ice cream. That&apos;s why
                we&apos;ve established strong relationships with local farmers,
                trusted suppliers, and ethical producers who share our
                commitment to excellence.
              </p>
              <div className="w-full h-full my-10 xs:my-16 md:my-20" data-aos="fade-up">
                <Image
                  src={"/blogs/bg_img_content.webp"}
                  width={630}
                  height={360}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="mt-[24px] lg:mt-[32px] mb-[16px] lg:mb-[20px] text-[18px] md:text-[20px] font-bold leading-[1] " data-aos="fade-up">
                A Taste of Local Goodness
              </h2>
              <p data-aos="fade-up">
                When it comes to our fruit-based flavors, we prioritize sourcing
                locally whenever the season allows. Imagine the vibrant burst of
                a perfectly ripe strawberry or the sweet tang of a freshly
                picked raspberry. These flavors shine brightest when they&apos;re at
                their peak.
              </p>
              <h2 className="mt-[24px] lg:mt-[32px] mb-[16px] lg:mb-[20px] text-[18px] md:text-[20px] font-bold leading-[1] " data-aos="fade-up">
                The Cream of the Crop
              </h2>
              <p data-aos="fade-up">
                The creamy, smooth texture that defines Glace starts with
                exceptional dairy. We partner with reputable dairies that
                prioritize the well-being of their animals and produce
                high-quality milk and cream.
              </p>
              <h2 className="mt-[24px] xs:mt-[36px] lg:mt-[48px] md:mt-[80px] mb-[18px] xs:mb-[28px] text-[22px] xs:text-[24px] md:text-[32px] font-bold leading-[1]" data-aos="fade-up">
                The Journey of a Single Ingredient
              </h2>
              <p data-aos="fade-up"> 
                Take, for example, our Madagascar Vanilla Bean ice cream. We
                don&apos;t just use vanilla extract; we source whole vanilla beans.
                We can trace these beans back to the farms where they were
                carefully cultivated and hand-picked. The aroma that fills our
                kitchen when these beans are cracked open is a testament to
                their quality.
              </p>
              <blockquote
                style={{
                  backgroundImage: "url('/blogs/bg_framer.webp')",
                }}
                className="max-[479px]:bg-none! max-[479px]:bg-[#4821ab12]! p-8 xs:p-[40px_20px_40px_90px] md:p-[40px_40px_40px_90px] bg-no-repeat bg-cover font-bold bg-[position:0_0] my-10 xs:my-12 md:my-14 "
                data-aos="fade-up"
              >
                The soul of truly great ice cream lies in the purity and
                integrity of its ingredients. This dedication to using the real
                thing, in its purest form, is what elevates our classic flavors
              </blockquote>
              <div className="pt-[40px] border-t-[1px] border-solid border-dark-blue flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-0 " data-aos="fade-up">
                <div className="flex items-center gap-5 justify-start ">
                    {/* Author image */}
                  {/* <Image
                    src={"#"}
                    width={64}
                    height={64}
                    alt="author"
                    className="w-[64px] h-[64px] rounded-full bg-[#d9d9d9] "
                  /> */}
                  <div className="w-[64px] h-[64px] rounded-full bg-[#d9d9d9] "></div>
                  <div className="">
                    <p className="text-[20px] font-bold ">Emily Jones</p>
                    <p className="text-pink-color">Admin</p>
                  </div>
                </div>
                <div>
                    <SocialButtons />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};


