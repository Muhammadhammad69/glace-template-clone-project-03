"use client";
import { Wrapper } from "@/components/wrapper";
import React from "react";
import Image from "next/image";
export const FollowUs = () => {

  return (
    <div className="overflow-clip" >
      <div className="w-full relative "  >
        {/* <Marquee> */}
        <div
          style={{
            backgroundImage: "url('/bg-pink.webp')",
          }}
          className="bg-no-repeat bg-cover bg-[position:0_0] w-full h-full absolute inset-[0%_auto_0%_0%] bg-pink-color animate-bgMove will-change-transform "
        ></div>
        <div
          style={{
            backgroundImage: "url('/bg-pink.webp')",
          }}
          className="bg-no-repeat bg-cover bg-[position:0_0] w-full h-full absolute inset-[0%_auto_0%_0%] bg-pink-color animate-bgMove will-change-transform right-auto left-[-99%] "
        ></div>
        {/* </Marquee> */}
        <Wrapper>
          <div className="py-[316px] relative mx-auto ">
            <div className="max-w-[588px] mx-auto ">
              <h1 className="text-neon-color max-[479px]:max-w-[225px] text-[48px] xs:text-[96px] md:text-[128px] tracking-[-2.56px] uppercase my-0 text-center font-bold leading-[1] relative font-oswald ">
                Scoop Us Out Online
              </h1>
            </div>
          </div>
        </Wrapper>
        {[0, 1].map((num) => (
          <div className={`z-[3] w-full h-full absolute inset-0 animate-bgMoveRight will-change-transform
          ${num === 1 && "left-auto right-[-160%]"}
          `} key={num}>
            <Image
              src={"/follow-us/img-1.webp"}
              width={450}
              height={570}
              alt=""
              className="p-[12px_21px] absolute top-[29px] xs:top-[63px] lg:top-[96px] right-[-540px] xs:right-[-360px] lg:right-[1316px] max-h-[240px] xs:max-h-[290px] md:max-h-[360px] lg:max-h-[499px] z-[1] -rotate-10 w-auto"
            />
            {/* <Image
              src={"/follow-us/img-1.webp"}
              width={530}
              height={570}
              alt=""
              className="p-[12px_21px] absolute top-[96px] right-[1316px] max-h-[499px] z-[1] -rotate-10 "
            /> */}
            <Image
              src={"/follow-us/img-2.webp"}
              width={400}
              height={400}
              alt=""
              className="p-[16px_27px_27px] absolute top-[275px] xs:top-[330px] md:top-[360px] lg:top-[286px] left-[47px] xs:left-[24px] md:left-[-48px] lg:left-[202px] max-h-[240px] xs:max-h-[290px] md:max-h-[380px] lg:max-h-[499px] z-[1] rotate-8 w-auto"
            />
            <Image
              src={"/follow-us/img-3.webp"}
              width={400}
              height={400}
              alt=""
              className="p-[8px_16px] absolute top-[16px] xs:top-[19px] md:top-[69px] lg:top-[48px] right-[16px] xs:right-[19px] md:right-[130px] lg:right-[220px] max-h-[240px] xs:max-h-[290px] md:max-h-[380px] lg:max-h-[499px] z-[2] -rotate-10 w-auto"
            />
            <Image
              src={"/follow-us/img-4.webp"}
              width={400}
              height={400}
              alt=""
              className="p-[16px_32px] absolute max-[479px]:right-[-290px] max-[768px]:bottom-[30px] max-[1024px]:right-[-140px] max-[1024px]:left-auto lg:bottom-[24px] left-[1256px] max-h-[240px] xs:max-h-[290px] md:max-h-[380px] lg:max-h-[504px] z-[2] rotate-8 w-auto "
            />
          </div>
        ))}
        <div className="z-10 flex items-center justify-center absolute inset-0 " >
          <Drag />
        </div>
      </div>
    </div>
  );
};




import { Button } from "@/components/ui/button";
import { frame, motion, useMotionValue, useSpring } from "motion/react";
import { RefObject, useEffect, useRef } from "react";
const MotionButton = motion.create(Button);
export function Drag() {
  const ref = useRef<HTMLButtonElement>(null);
  const { x, y } = useFollowPointer(ref);

  return (
    <MotionButton style={{ x, y }} ref={ref} variant={"customOne"}>
      Follow @Glace
    </MotionButton>
  );
}

const spring = { damping: 3, stiffness: 50, restDelta: 0.001 };

export function useFollowPointer(ref: RefObject<HTMLButtonElement | null>) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current!;

    const handlePointerMove = ({ clientX, clientY }: MouseEvent) => {
      const rect = element.getBoundingClientRect();

      // Calculate element center offset in the viewport coordinate system
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      frame.read(() => {
        // directly set motion values based on cursor vs element center
        x.set(clientX - centerX);
        y.set(clientY - centerY);
      });
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [ref, x, y]);

  return { x, y };
}



// export function useFollowPointer(ref: RefObject<HTMLButtonElement | null>) {
//     const x = useMotionValue(0)
//     const y = useMotionValue(0)
  
// //   const x = useSpring(0, { damping: 3, stiffness: 50, restDelta: 0.001 });
// //   const y = useSpring(0, { damping: 3, stiffness: 50, restDelta: 0.001 });

//   useEffect(() => {
//     if (!ref.current) return;

//     const handlePointerMove = ({ clientX, clientY }: MouseEvent) => {
//       const element = ref.current!;
//       const rect = element.getBoundingClientRect();

//       frame.read(() => {
//         x.set(clientX - rect.left - rect.width / 2);
//         y.set(clientY - rect.top - rect.height / 2);
//       });
//     };

//     window.addEventListener("pointermove", handlePointerMove);
//     return () => window.removeEventListener("pointermove", handlePointerMove);
//   }, [ref, x, y]);

//   return { x, y };
// }


// export function useFollowPointer(ref: RefObject<HTMLButtonElement | null>) {
//   const x = useSpring(0, spring);
//   const y = useSpring(0, spring);

//   useEffect(() => {
//     if (!ref.current) return;

//     const handlePointerMove = ({ clientX, clientY }: MouseEvent) => {
//       const element = ref.current!;
//       frame.read(() => {
//         x.set(
//           clientX +
//             window.scrollX -
//             element.offsetLeft -
//             element.offsetWidth / 2
//         );
//         y.set(
//           clientY +
//             window.scrollY -
//             element.offsetTop -
//             element.offsetHeight / 2
//         );
//       });
//     };

//     window.addEventListener("pointermove", handlePointerMove);
//     return () => window.removeEventListener("pointermove", handlePointerMove);
//   }, [ref, x, y]);

//   return { x, y };
// }