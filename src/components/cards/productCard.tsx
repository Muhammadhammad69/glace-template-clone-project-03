import React from "react";
import Marquee from "react-fast-marquee";
import Image from "next/image";
import { ProductType } from "@/components/type";
export const ProductCard = ({ product }: { product: ProductType }) => {
  return (
    <div
      style={{
        backgroundColor: product.lightColor,
      }}
      className="max-h-[600px] md:max-h-[632px]  h-full relative overflow-hidden group  "
    >
      {/*image card wrapper  */}
      <div className="py-[40px] xs:py-[50px] px-[22px] xs:px-[48px] flex flex-col gap-6 xs:gap-12 justify-between items-center h-full relative">
        {/* image div */}
        <div className="pt-[24px] xs:pt-[48px] pb-[20px] xs:pb-[24x] overflow-hidden flex items-center justify-center ">
          <Image
            src={product.image}
            width={320}
            height={288}
            alt={product.alt}
            className="w-[80%] xs:w-auto h-auto group-hover:opacity-0"
          />
        </div>
        {/* card content */}
        <div className="flex flex-col items-center justify-center gap-6  ">
          <h3
            style={{
              color: product.color,
            }}
            className="font-oswald text-[24px]  font-bold text-center max-w-[288px] "
          >
            {product.title}
          </h3>
          <button
            style={{
              backgroundColor: product.color,
            }}
            className={`  py-[12px] px-[32px] font-oswald text-[14px] xs:text-[16px] font-bold leading-[1] text-white rounded-[25px] `}
          >
            Shop Now - ${product.price} USD
          </button>
        </div>
      </div>

      <div
        style={{
          backgroundImage: `url(${product.bgImage})`,
        }}
        className="absolute inset-[0%_0%_auto] h-[50%]! xs:h-[70%] w-full bg-cover bg-no-repeat bg-[position:0px_0px] z-10 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-[2000ms] ease-in-out overflow-hidden"
      >
        {/* Image overlay content */}
        <div className="z-20 absolute bottom-0 left-0 right-0 w-full h-full flex items-start justify-between">
          {/* Wave container */}

          <div className="absolute bottom-0 left-0 right-0 w-[200%] mb-[-20px]  h-[40px] overflow-hidden">
            <Marquee>
              <div
                className="animate-waveMove w-auto h-10 flex"
                style={{
                  color: product.lightColor, // You can replace with product.lightColor
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 1440 40"
                  fill="none"
                  className="w-[50%] h-full"
                >
                  <path
                    d="M38.7196 3.20132L-19 18.16L-19 40L1445.68 40C1453.04 40 1459 34.0374 1459 26.6822C1459 12.1629 1445.29 1.55309 1431.23 5.19558L1394.21 14.7922C1385.68 17.0009 1376.74 17.0009 1368.22 14.7922L1323.49 3.20133C1310.33 -0.209878 1296.51 -0.209879 1283.35 3.20132L1245.7 12.9587C1232.54 16.3699 1218.72 16.3699 1205.56 12.9587L1167.91 3.20132C1154.75 -0.20988 1140.93 -0.209882 1127.77 3.20132L1090.12 12.9587C1076.96 16.3699 1063.15 16.3699 1049.98 12.9587L1012.33 3.20132C999.17 -0.20988 985.356 -0.209882 972.193 3.20132L934.544 12.9587C921.381 16.3699 907.566 16.3699 894.404 12.9587L856.754 3.20132C843.591 -0.20988 829.777 -0.20988 816.614 3.20132L778.965 12.9587C765.802 16.3699 751.987 16.3699 738.825 12.9587L701.175 3.20132C688.013 -0.209879 674.198 -0.20988 661.035 3.20132L623.386 12.9587C610.223 16.3699 596.408 16.3699 583.246 12.9587L545.596 3.20132C532.434 -0.209879 518.619 -0.20988 505.456 3.20132L467.807 12.9587C454.644 16.3699 440.829 16.3699 427.667 12.9587L390.017 3.20132C376.855 -0.20988 363.04 -0.209882 349.878 3.20132L312.228 12.9587C299.065 16.3699 285.251 16.3699 272.088 12.9587L234.438 3.20132C221.276 -0.209879 207.461 -0.209878 194.299 3.20132L156.649 12.9587C143.486 16.3699 129.672 16.3699 116.509 12.9587L78.8593 3.20132C65.6968 -0.209879 51.8821 -0.209879 38.7196 3.20132Z"
                    fill="currentColor"
                  ></path>
                </svg>
                {/* Duplicate for seamless loop */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 1440 40"
                  fill="none"
                  className="w-[50%] h-full"
                >
                  <path
                    d="M38.7196 3.20132L-19 18.16L-19 40L1445.68 40C1453.04 40 1459 34.0374 1459 26.6822C1459 12.1629 1445.29 1.55309 1431.23 5.19558L1394.21 14.7922C1385.68 17.0009 1376.74 17.0009 1368.22 14.7922L1323.49 3.20133C1310.33 -0.209878 1296.51 -0.209879 1283.35 3.20132L1245.7 12.9587C1232.54 16.3699 1218.72 16.3699 1205.56 12.9587L1167.91 3.20132C1154.75 -0.20988 1140.93 -0.209882 1127.77 3.20132L1090.12 12.9587C1076.96 16.3699 1063.15 16.3699 1049.98 12.9587L1012.33 3.20132C999.17 -0.20988 985.356 -0.209882 972.193 3.20132L934.544 12.9587C921.381 16.3699 907.566 16.3699 894.404 12.9587L856.754 3.20132C843.591 -0.20988 829.777 -0.20988 816.614 3.20132L778.965 12.9587C765.802 16.3699 751.987 16.3699 738.825 12.9587L701.175 3.20132C688.013 -0.209879 674.198 -0.20988 661.035 3.20132L623.386 12.9587C610.223 16.3699 596.408 16.3699 583.246 12.9587L545.596 3.20132C532.434 -0.209879 518.619 -0.20988 505.456 3.20132L467.807 12.9587C454.644 16.3699 440.829 16.3699 427.667 12.9587L390.017 3.20132C376.855 -0.20988 363.04 -0.209882 349.878 3.20132L312.228 12.9587C299.065 16.3699 285.251 16.3699 272.088 12.9587L234.438 3.20132C221.276 -0.209879 207.461 -0.209878 194.299 3.20132L156.649 12.9587C143.486 16.3699 129.672 16.3699 116.509 12.9587L78.8593 3.20132C65.6968 -0.209879 51.8821 -0.209879 38.7196 3.20132Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </div>
            </Marquee>
          </div>
        </div>
      </div>
      {/* New */}
      {product.isNew && (
        <div className="absolute top-0 right-0 z-30 max-w-full">
          <Marquee>
            <Image
              src={"/product-images/new.webp"}
              width={450}
              height={48}
              alt=""
              className="max-w-full h-[30px] xs:h-[48px] "
            />
            <Image
              src={"/product-images/new.webp"}
              width={450}
              height={48}
              alt=""
              className="max-w-full h-[30px] xs:h-[48px]"
            />
          </Marquee>
        </div>
      )}
    </div>
  );
};
