"use client";
import React, { useEffect } from "react";
import { BlogCarousel } from "../HomePage/blogCarousel";
import products from "@/components/products.json";
import { ProductCard } from "../cards/productCard";
import { Wrapper } from "../wrapper";
import { slug } from "@/utils/helperFunction";
import Link from "next/link";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { WaveComponent } from "../waveComponent";
export const YouMayAlsoLike = ({ color }: { color: string }) => {
   useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  return (
    <div className="">
      <div className="mt-[-25px] xs:mt-[-35px] text-white" >
        <WaveComponent />
      </div>
      <Wrapper>
        <div className="py-[40px] xs:py-[80px] md:py-[120px] lg:py-[160px]">
          <div data-aos="fade-up">
            <h2
              style={{
                color: color,
              }}
              className="text-[36px] xs:text-[48px] font-oswald font-bold tracking-[-0.48px] text-center uppercase"
            >
              You May Also Like
            </h2>
          </div>
          <div className="mt-[40px] lg:mt-[80px]">
            <div className="hidden  lg:grid grid-cols-3 gap-[24px] ">
              {products.map((product, index) => (
                <React.Fragment key={index}>
                  {index < 3 && (
                    <Link  href={`/product/${slug(product.title)}`} className="cursor-pointer" data-aos="fade-up">
                      <ProductCard key={product.id} product={product} />
                    </Link>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
          <div className="lg:hidden">
            <BlogCarousel value="product" />
          </div>
        </div>
      </Wrapper>
    </div>
  );
};
