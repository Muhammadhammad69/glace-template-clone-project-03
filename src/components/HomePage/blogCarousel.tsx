"use client";
import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import blogs from "@/components/blog.json";
import { BlogCard } from "@/components/cards/blogCard";

import "swiper/css";
import "swiper/css/effect-flip";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { EffectFlip, Pagination, Navigation } from "swiper/modules";
import products from "@/components/products.json";
import { ProductCard } from "../cards/productCard";
import Link from "next/link";
import { slug } from "@/utils/helperFunction";
export const BlogCarousel = ({value}: {value: "blog" | "product"})=> {
  const paginationRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const swiperRef = useRef<any>(null);
  useEffect(() => {
    if (swiperRef.current && paginationRef.current) {
      // 🔥 Re-attach pagination after DOM is ready
      swiperRef.current.params.pagination.el = paginationRef.current;
      swiperRef.current.pagination.init();
      swiperRef.current.pagination.render();
      swiperRef.current.pagination.update();
    }
  }, []);
  return (
    <div className="relative mx-auto">
      <Swiper
        effect={"flip"}
        grabCursor={true}
        pagination={{
          clickable: true,
          el: paginationRef.current, // attach ref
          renderBullet: (_, className) => {
            return `<span class="${className} custom-bullet"></span>`;
          },
        }}
       onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
        }}
        modules={[EffectFlip, Pagination, Navigation]}
        className="mySwiper"
      >
        {value === "blog" && blogs.map((blog) => (
          <SwiperSlide key={blog.id}>
            <Link href={`/single-blog/${slug(blog.title)}`} className="flex items-center justify-center mx-auto ">
              <BlogCard blog={blog} />
            </Link >
          </SwiperSlide>
        ))}
        {value === "product" && products.map((product) => (
          <SwiperSlide key={product.id} >
            <Link href={`/product/${slug(product.title)}`} className="flex items-center justify-center mx-auto py-[10px] xs:h-[700px]">
              <ProductCard product={product} />
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ✅ Pagination Container */}
      <div
        ref={paginationRef}
        className="custom-pagination mt-[100px] flex gap-1.5 z-10 items-center justify-center"
      ></div>

      <style jsx global>{`
        .custom-bullet {
          width: 12px;
          height: 12px;
          border-radius: 9999px;
          background: #4821ab4d;
          display: inline-block;
          cursor: pointer;
          opacity : 1 !important;
          
        }
        .swiper-pagination-bullet-active.custom-bullet {
          background: #4821AB;
         
        }
      `}</style>
    </div>
  );
}
