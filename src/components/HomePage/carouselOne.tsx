"use client";
import React, { useEffect, useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import Image from "next/image";
// import required modules
import { EffectCoverflow, Navigation } from "swiper/modules";

import { motion, useAnimation } from "motion/react";
import { Button } from "@/components/ui/button";
import products from "@/components/products.json";
import Link from "next/link";
import { slug } from "@/utils/helperFunction";


const MotionImage = motion.create(Image);
const MotionButton = motion.create(Button);
export const CarouselOne = () =>{
  const sortedProducts = [...products].sort((a, b) => a.id - b.id);

  const [activeSlideInd, setActiveSlideInd] = useState(0);

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const controls1 = useAnimation();
  const buttonControls = useAnimation();
  const titleAnimation = useAnimation();
  const leftNavBtnAnimation = useAnimation();
  const rightNavBtnAnimation = useAnimation();
  const handleHoverStart = (value: "button" | "left" | "right") => {
    if (value === "left") {
      leftNavBtnAnimation.start({
        scaleX: [1, 1.2],
        scaleY: [1, 0.8], // simulate scaleZ depth
        transition: {
          duration: 1.2,
          ease: "easeInOut",
        },
      });
    } else if (value === "right") {
      rightNavBtnAnimation.start({
        scaleX: [1, 1.2],
        scaleY: [1, 0.8], // simulate scaleZ depth
        transition: {
          duration: 1.2,
          ease: "easeInOut",
        },
      });
    } else {
      buttonControls.start({
        scaleX: [1, 1.2],
        scaleY: [1, 0.9], // simulate scaleZ depth
        transition: {
          duration: 1,
          ease: "easeInOut",
        },
      });
    }
  };

  // 🔴 When mouse leaves
  const handleHoverEnd = (value: "button" | "left" | "right") => {
    if (value === "left") {
      leftNavBtnAnimation.start({
        scaleX: 1,
        rotateY: 0,
        transition: { duration: 0.5, ease: "easeOut" },
      });
    } else if (value === "right") {
      rightNavBtnAnimation.start({
        scaleX: 1,
        rotateY: 0,
        transition: { duration: 0.5, ease: "easeOut" },
      });
    } else {
      buttonControls.start({
        scaleX: 1,
        scaleY: 1,
        transition: { duration: 0.5, ease: "easeOut" },
      });
    }
  };

  useEffect(() => {
    // const interval = setInterval(() => {
    //   leftNavBtnAnimation.start({
    //     scaleX: [1, 1.2, 1],
    //     scaleY: [1, 0.8, 1],
    //     transition: {
    //       duration: 2, // total duration of one cycle
    //       ease: "easeInOut",
    //       // loop forever
    //       repeatType: "mirror",
    //     },
    //   });
    //   rightNavBtnAnimation.start({
    //     scaleX: [1, 1.2, 1],
    //     scaleY: [1, 0.8, 1],
    //     transition: {
    //       duration: 2, // total duration of one cycle
    //       ease: "easeInOut",
    //       // loop forever
    //       repeatType: "mirror",
    //     },
    //   });
    //   titleAnimation.start({
    //     scaleX: [1, 1.2, 1],
    //     scaleY: [1, 1.2, 1],
    //     rotateZ: -10,
    //     transition: {
    //       duration: 2,
    //       ease: "easeInOut",
    //       repeatType: "mirror",
    //     },
    //   });
    // }, 5000);

    return () => {
    //   clearInterval(interval);
    };
  }, [controls1]);
  return (
    <div className="flex flex-col items-center pt-20 pb-10 ">
      <Swiper
        effect={"coverflow"}
        centeredSlides={true}
        slidesPerView={"auto"}
        onSlideChange={(swiper) => {
          setActiveSlideInd(swiper.realIndex);
        }}
        loop={true}
        navigation={false}
        onInit={(swiper) => {
          // Link refs after swiper initialization
          // @ts-expect-error: Swiper types don't include dynamic navigation refs
          swiper.params.navigation.prevEl = prevRef.current;
          // @ts-expect-error: Swiper types don't include dynamic navigation refs
          swiper.params.navigation.nextEl = nextRef.current;
          swiper.navigation.init();
          swiper.navigation.update();
        }}
        coverflowEffect={{
          rotate: 0,
          stretch: -80,
          depth: 200,
          modifier: 2.5,
          slideShadows: false,
        }}
        modules={[EffectCoverflow, Navigation]}
        className="w-full max-w-[1200px] mySwiper relative "
      >
        {/* Custom Navigation Buttons */}
        <div ref={prevRef}>
          <MotionImage
            animate={leftNavBtnAnimation}
            onHoverStart={() => {
              handleHoverStart("left");
            }}
            onHoverEnd={() => {
              handleHoverEnd("left");
            }}
            src={"/nav-left-btn.webp"}
            width={58}
            height={58}
            alt="prev"
            className="absolute w-[36px] xs:w-[46px] md:w-[58px]  h-[36px] xs:h-[46px] md:h-[58px] left-0 xs:left-[10%]  md:left-[25%] lg:left-[28%] top-[27%] -translate-y-1/2  z-10 cursor-pointer "
          />
        </div>

        <div ref={nextRef}>
          <MotionImage
            animate={rightNavBtnAnimation}
            onHoverStart={() => {
              handleHoverStart("right");
            }}
            onHoverEnd={() => {
              handleHoverEnd("right");
            }}
            src={"/nav-right-btn.webp"}
            width={58}
            height={58}
            alt="prev"
            className="absolute w-[36px] xs:w-[46px] md:w-[58px] h-[36px] xs:h-[46px] md:h-[58px] right-0 xs:right-[10%]  md:right-[25%] lg:right-[28%] top-[27%] -translate-y-1/2 z-10  cursor-pointer "
          />
        </div>

        {sortedProducts.map((product, i) => (
          <SwiperSlide
            key={i}
            className=" xs:w-[300px]! lg:w-[350px]! xl:w-[450px]!   flex flex-col items-center justify-center "
          >
            <div>
              <Image
                src={product.image}
                alt={product.title}
                width={340}
                height={340}
                className={`w-full h-[250px] xs:h-full object-contain drop-shadow-xl ${activeSlideInd=== i ? "block": "max-[768px]:hidden"} `}
              />
              
            </div>
            {/* Text + Button */}
            {activeSlideInd === i && (
              <>
              <motion.div
                initial={{ rotateZ: -10 }}
                animate={titleAnimation}
                className="absolute max-w-[165px] xs:max-w-[184px] md:max-w-[198px] lg:max-w-[287px] bottom-[48%] xs:bottom-[45%] md:bottom-[50%] lg:bottom-[35%] left-[20px] xs:left-[-25px] rotate-z-[-10deg] lg:mb-0 "
              >
                <div
                  className="text-[20px] xs:text-[28px] md:text-[24px] lg:text-[36px] relative leading-[1.3] text-center z-2 text-red font-oswald font-bold "
                  style={{
                    color: product.strokeTextColor,
                  }}
                >
                  {product.title}
                </div>
                <div
                  className="z-1 absolute inset-0 text-[20px] xs:text-[28px] md:text-[24px] lg:text-[36px] font-oswald font-bold text-center leading-[1.3]"
                  style={{
                    WebkitTextStrokeWidth: "30px",
                    WebkitTextStrokeColor: product.color,
                  }}
                >
                  {product.title}
                </div>
              </motion.div>
                <div className="text-center  mt-10 overflow-hidden">
                  <motion.p
                    className=" mt-2 text-[18px] font-oswald max-w-[415px] mb-[30px] text-center"
                    style={{ color: product.color }}
                  >
                    {product.description}
                  </motion.p>
                  <Link href={`/product/${slug(product.title)}`}> 
                  
                  <MotionButton
                    animate={buttonControls}
                    onHoverStart={() => {
                      handleHoverStart("button");
                    }}
                    onHoverEnd={() => {
                      handleHoverEnd("button");
                    }}
                    className="text-white transition-colors ease-in-out duration-300 hover:text-white! "
                    variant={"customOne"}
                    style={{ backgroundColor: product.color }}
                  >
                    SHOP NOW
                  </MotionButton>
                  </Link>
                </div>
              </>
            )}
          </SwiperSlide>
        ))}
        {/* <SwiperSlide>
          
        </SwiperSlide> */}
      </Swiper>

      {/* Text + Button Below */}
      {/* <div className="text-center max-w-[600px] mt-6 overflow-hidden">
        <motion.p 
        animate={
         controlsContent
        }
        className=" mt-2 text-[18px] font-oswald max-w-[415px] mb-[30px] text-center"
        style={{ color: product[0].color}}
        >
         {product[0].description}
        </motion.p>
        <MotionButton
          animate={buttonControls}
          onHoverStart={() => {
            handleHoverStart("button");
          }}
          onHoverEnd={() => {
            handleHoverEnd("button");
          }}
          className="text-white transition-colors ease-in-out duration-300"
          variant={"customOne"}
          style={{ backgroundColor: product[0].color}}
        >
          SHOP NOW
        </MotionButton>
      </div> */}
    </div>
  );
}