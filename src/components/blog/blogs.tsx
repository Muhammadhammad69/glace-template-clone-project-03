import React, { useEffect } from "react";
import { Wrapper } from "../wrapper";
import { Button } from "../ui/button";
import blogs from "@/components/blog.json";
import { BlogCard } from "../cards/blogCard";
import Link from "next/link";
import { slug } from "@/utils/helperFunction";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import AOS from 'aos';
import 'aos/dist/aos.css';
export const BlogsContent = ({ blogType }: { blogType: string }) => {
  const fileredBlogs =
    blogType === "all"
      ? blogs
      : blogs.filter(
          (b) => b.topic.trim().toLowerCase() === blogType.trim().toLowerCase()
        );
  const topics = blogs.map((b) => b.topic);
  const uniqueTopics = [...new Set(topics)];
   useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  return (
    <div>
      <Wrapper>
        <div className="py-[40px] xs:py-[90px]">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-0 mb-[40px] xs:mb-[60px] md:mb-[80px]">
            <h2 className="text-dark-blue text-[40px] xs:text-[48px] font-oswald font-bold uppercase " data-aos="fade-up">
              Latest Post
            </h2>
            <div className="flex  xs:flex-row flex-wrap xs:items-center xs:justify-center gap-[24px]" >
              <Link href={"/blogs"} data-aos="fade-up">
                <Button
                  className={` h-[52px]! px-6! rounded-[100px] text-[18px] xs:text-[20px] font-bold font-oswald text-center transition-colors duration-300 ease-in-out cursor-pointer uppercase hover:bg-none hover:bg-dark-blue hover:text-neon-color
                ${
                  blogType === "all"
                    ? "bg-dark-blue text-neon-color"
                    : "bg-light-blue text-dark-blue "
                }`}
                >
                  All
                </Button>
              </Link>
              {uniqueTopics.map((topic, index) => (
                <Link href={`/blog-type/${slug(topic)}`} data-aos="fade-up" key={index}>
                  <Button
                    
                    className={` h-[52px]! px-6! rounded-[100px] text-[18px] xs:text-[20px] font-bold font-oswald text-center transition-colors duration-300 ease-in-out cursor-pointer uppercase hover:bg-dark-blue hover:text-neon-color
                    ${
                      blogType.trim().toLowerCase() ===
                      topic.trim().toLowerCase()
                        ? "bg-dark-blue text-neon-color"
                        : "bg-light-blue text-dark-blue "
                    }
                  `}
                  >
                    {topic}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
          <div className="mb-[100px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-[60px] xs:gap-y-[90px] md:gap-y-[120px] gap-x-[24px]">
            {fileredBlogs.map((blog) => (
              <Link
                href={`/single-blog/${slug(blog.title)}`}
                key={blog.id}
                className="bg-white"
                data-aos="fade-up"
              >
                <BlogCard blog={blog} />
              </Link>
            ))}
          </div>
          <div className="flex items-center justify-center flex-wrap gap-6">
            <ul className="flex items-center justify-center flex-wrap gap-2">
              <div className="mr-4 w-[52px] h-[52px] bg-light-blue text-dark-blue hover:bg-dark-blue hover:text-neon-color flex items-center justify-center cursor-pointer rounded-full">
                <FaChevronLeft size={30} />
              </div>
              {[1, 2, 3, "...", 10].map((number, index) => {
                return (
                  <li
                    key={index}
                    className="w-[52px] h-[52px] bg-light-blue text-dark-blue hover:bg-dark-blue hover:text-neon-color flex items-center justify-center cursor-pointer rounded-full font-oswald text-[20px] font-bold"
                  >
                    {number}
                  </li>
                );
              })}
              <div className="ml-4 w-[52px] h-[52px] bg-light-blue text-dark-blue hover:bg-dark-blue hover:text-neon-color flex items-center justify-center cursor-pointer rounded-full ">
                <FaChevronRight size={30} />
              </div>
            </ul>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};
