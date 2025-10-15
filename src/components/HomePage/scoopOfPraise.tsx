"use client";
import { useEffect, useRef, useState } from "react";
import { Wrapper } from "@/components/wrapper";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import Image from "next/image";

export const ScoopOfPraise =({color, bgImage, bgColor}: {color: string, bgImage?: string | undefined, bgColor?: string})=> {
  const div1 = useScrollAnimation(["-80%", "170%"], [1, 1]);
  const head1 = useScrollAnimation(["0", "0"], [1.3, 1]);
  const div2 = useScrollAnimation(["0%", "200%"], [1, 1]);
  const div3 = useScrollAnimation(["-200%", "0%"], [1, 1]);
  const div4 = useScrollAnimation(["-200%", "0%"], [1, 1]);
  const div5 = useScrollAnimation(["-100%", "100%"], [1, 1]);

  return (
    <section className="overflow-clip">
      <div
        style={{
          backgroundImage: bgImage ? `url(${bgImage})` : "none",
          backgroundColor: bgImage ? undefined : bgColor
        }}
        className="bg-center bg-cover bg-no-repeat box-border "
      >
        <Wrapper>
          <div 
          style={{
            color: color
          }}
          className= "py-[360px] md:py-[545px] lg:py-[612px] relative font-oswald  box-border ">
            <div className="h-[200vh] box-border ">
              <motion.div
                initial={{
                  scale: 1,
                }}
                ref={head1.ref}
                style={{ scale: head1.scale }}
                className="sticky h-[70vh] top-[20vh] "
              >
                <h1 className="text-[96px] md:text-[200px] text-center max-w-[290px] md:max-w-[577px] mx-auto uppercase tracking-[-4px] font-bold leading-[1] ">
                  Scoop of Praise
                </h1>
              </motion.div>
            </div>
            <motion.div
              ref={div1.ref}
              style={{ y: div1.y }}
              className="bg-white absolute max-w-[160px] xs:max-w-[240px] md:max-w-[306px] px-[9px] pt-[12px] left-0 xs:left-[20px] top-[-120px] xs:top-[-126pxpx]  md:left-[64px] md:top-[24px]  inset-[160px_auto_auto_0%] box-border"
            >
              <Image
                src={"/bg-img-01.webp"}
                width={400}
                height={400}
                alt="bg-img-01"
                className="w-full max-w-full h-[159px] xs:h-[240px] md:h-[327px] overflow-clip"
              />
              <div className="p-[16px_0] xs:py-[18px] md:p-[24px_15px] box-border text-dark-blue ">
                <p className="text-[14px] xs:text-[16px] md:text-[20px] leading-[1.4] text-dark-blue">
                  Glace is pure magic in a scoop! The best ice cream I&apos;ve ever
                  had.
                </p>
                <p className=" text-[20px] xs:text-[24px] md:text-[28px] leading-[1] -rotate-6  ml-auto max-w-[66px] xs:max-w-[102px] mt-[16px] text-right text-pink-color ">
                  Sarah M.
                </p>
              </div>
            </motion.div>
            <motion.div
              ref={div2.ref}
              style={{ y: div2.y }}
              className="bg-white absolute max-w-[160px] xs:max-w-[240px] md:max-w-[306px] px-[9px] pt-[12px] top-[600px] xs:top-auto md:top-[720px] left-0 lg:top-[469px] lg:left-[330px] max-[479px]:bottom-auto max-[768px]:bottom-[900px] box-border"
            >
              <Image
                src={"/bg-img-02.webp"}
                width={400}
                height={400}
                alt="bg-img-01"
                className="w-full max-w-full h-[159px] xs:h-[240px] md:h-[327px] overflow-clip"
              />
              <div className="p-[16px_0] xs:py-[18px] md:p-[24px_15px] box-border ">
                <p className="text-[14px] xs:text-[16px] md: leading-[1.4] text-dark-blue">
                  So creamy and delicious! A must-try for any ice cream lover.
                </p>
                <p className="text-[20px] xs:text-[24px] md:text-[28px] leading-[1] -rotate-6  ml-auto max-w-[66px] xs:max-w-[102px] mt-[16px] text-right text-pink-color ">
                  Emily K.
                </p>
              </div>
            </motion.div>
            <motion.div
              ref={div3.ref}
              style={{ y: div3.y }}
              className="bg-white absolute max-w-[160px] xs:max-w-[240px] md:max-w-[306px] px-[9px] pt-[12px] bottom-[212px] xs:bottom-[800px] md:bottom-[280px] lg:bottom-[490px] right-0 md:right-[48px] lg:right-[330px] box-border max-[479]:left-0 max-[768]:left-auto"
            >
              <Image
                src={"/bg-img-03.webp"}
                width={400}
                height={400}
                alt="bg-img-01"
                className="w-full max-w-full h-[159px] xs:h-[240px] md:h-[327px] overflow-clip"
              />
              <div className="p-[16px_0] xs:py-[18px] md:p-[24px_15px] box-border ">
                <p className="text-[14px] xs:text-[16px] md: leading-[1.4] text-dark-blue">
                  The unique flavors are incredible. I&apos;m hooked!
                </p>
                <p className="text-[20px] xs:text-[24px] md:text-[28px] leading-[1] -rotate-6  ml-auto max-w-[66px] xs:max-w-[102px] mt-[16px] text-right text-pink-color ">
                  David L.
                </p>
              </div>
            </motion.div>
            <motion.div
              ref={div4.ref}
              style={{ y: div4.y }}
              className="bg-white absolute max-w-[160px] xs:max-w-[240px] md:max-w-[306px] px-[9px] pt-[12px] bottom-[560px] xs:bottom-[120px] md:bottom-[128px] lg:bottom-[160px] left-auto md:left-[48px] lg:left-[112px] max-[479px]:right-0 max-[768px]:right-[64px] box-border"
            >
              <Image
                src={"/bg-img-04.webp"}
                width={400}
                height={400}
                alt="bg-img-01"
                className="w-full max-w-full h-[159px] xs:h-[240px] md:h-[327px] overflow-clip"
              />
              <div className="p-[16px_0] xs:py-[18px] md:p-[24px_15px] box-border ">
                <p className="text-[14px] xs:text-[16px] md: leading-[1.4] text-dark-blue">
                  The flavor combinations are out of this world!
                </p>
                <p className="text-[20px] xs:text-[24px] md:text-[28px] leading-[1] -rotate-6  ml-auto max-w-[66px] xs:max-w-[102px] mt-[16px] text-right text-pink-color ">
                  Michael R.
                </p>
              </div>
            </motion.div>
            <motion.div
              ref={div5.ref}
              style={{ y: div5.y }}
              className="bg-white absolute max-w-[160px] xs:max-w-[240px] md:max-w-[306px] px-[9px] pt-[12px] top-[209px] xs:top-[-320px] md:top-[64px] right-0 xs:right-[-96px] md:right-[-64px] lg:top-0 lg:right-0  lg:mt-[280px] box-border"
            >
              <Image
                src={"/bg-img-05.webp"}
                width={400}
                height={400}
                alt="bg-img-01"
                className="w-full max-w-full h-[159px] xs:h-[240px] md:h-[327px] overflow-clip"
              />
              <div className="p-[16px_0] xs:py-[18px] md:p-[24px_15px] box-border ">
                <p className="text-[14px] xs:text-[16px] md: leading-[1.4] text-dark-blue">
                  My kids and I absolutely love Glace! It&apos;s our new favorite
                  treat.
                </p>
                <p className="text-[20px] xs:text-[24px] md:text-[28px] leading-[1] -rotate-6  ml-auto max-w-[66px] xs:max-w-[102px] mt-[16px] text-right text-pink-color ">
                  Jessica P.
                </p>
              </div>
            </motion.div>
          </div>
        </Wrapper>
      </div>
    </section>
  );
}

export function useScrollAnimation(
  yRange: [string, string] = ["-70%", "150%"],
  scaleRange: [number, number] = [0.8, 1.3]
): {
  ref: React.RefObject<HTMLDivElement | null>; // ✅ fixed type
  y: MotionValue<string>;
  scale: MotionValue<number>;
} {
  const ref = useRef<HTMLDivElement | null>(null); // ✅ explicitly allow null
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  const { scrollYProgress } = useScroll(
    ready
      ? {
          target: ref,
          offset: ["start end", "end start"],
        }
      : { container: undefined }
  );

  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);

  return { ref, y, scale };
}
