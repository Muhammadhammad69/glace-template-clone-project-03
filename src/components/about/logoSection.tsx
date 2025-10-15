import Image from "next/image";
import Link from "next/link";
export const LogoSection = () => {
  return (
    <section className="relative overflow-visible">
      <div className="relative w-full max-w-[1400px] mx-auto flex items-center justify-center flex-wrap ">
        {/* Logo 1 */}
        <div
          style={{ backgroundImage: "url('/about/bg-logo-01.webp')" }}
          className=" z-[3] w-full max-w-[100px] xs:max-w-[150px] sm:max-w-[200px] md:max-w-[250px] lg:max-w-[320px] h-[100px] xs:h-[150px] sm:h-[200px] md:h-[250px] lg:h-[320px] bg-cover bg-no-repeat flex items-center justify-center 
                 hover:-translate-y-6 transition-all duration-500 ease-in-out animate-anticlockwise mt-[-100px] xs:mt-[-150px] sm:mt-[-180px] md:mt-[-250px]  overflow-visible"
        >
          <Image 
          src="/about/logo-01.svg" 
          width={160} 
          height={95} 
          alt="logo1"
          className="w-[70%] sm:w-[160px] h-[70%] sm:h-[95px] "
          />
        </div>

        {/* Logo 2 */}
        <div
          style={{ backgroundImage: "url('/about/bg-logo-02.webp')" }}
          className=" z-[1] w-full max-w-[140px] xs:max-w-[200px] sm:max-w-[250px] md:max-w-[300px] h-[140px] xs:h-[200px] sm:h-[250px] md:h-[300px] lg:max-w-[420px] lg:h-[420px] bg-cover bg-no-repeat flex items-center justify-center 
                 hover:-translate-y-6 transition-all duration-500 ease-in-out animate-clockwise mt-[-70px] md:mt-[-110px] ml-[-25px] xs:ml-[-45px] sm:ml-[-60px] "
        >
          <Link href="/about/#" className="flex items-center justify-center">
            <Image
              src="/about/logo-02.webp"
              width={200}
              height={95}
              alt="logo2"
              className="w-[70%] sm:w-[200px] h-[70%] sm:h-[95px] "
            />
          </Link>
        </div>

        {/* Logo 3 */}
        <div
          style={{ backgroundImage: "url('/about/bg-logo-03.webp')" }}
          className=" z-[2] w-full max-w-[90px] xs:max-w-[140px] sm:max-w-[190px] md:max-w-[240px] h-[90px] xs:h-[140px] sm:h-[190px] md:h-[240px] lg:max-w-[308px] lg:h-[308px] bg-cover bg-no-repeat flex items-center justify-center 
                 hover:-translate-y-6 transition-all duration-500 ease-in-out animate-anticlockwise mt-[-100px] xs:mt-[-150px] sm:mt-[-180px] md:mt-[-200px] ml-[-25px] xs:ml-[-45px] sm:ml-[-60px]  "
        >
          <Link href="/about/#" className="flex items-center justify-center">
            <Image
              src="/about/logo-03.webp"
              width={160}
              height={40}

              alt="logo3"
              className="w-[70%] sm:w-[160px] h-[70%] sm:h-[40px] "
            />
          </Link>
        </div>

        {/* Logo 4 */}
        {/* <div
          style={{ backgroundImage: "url('/about/bg-logo-01.webp')" }}
          className=" z-[3] w-[340px] h-[340px] bg-cover bg-no-repeat flex items-center justify-center 
                 hover:-translate-y-6 transition-all duration-500 ease-in-out animate-anticlockwise mt-[-200px] ml-[-60px] "
        >
          <Link href="/about/#" className="flex items-center justify-center">
            <Image
              src="/about/logo-04.webp"
              width={160}
              height={75}
              alt="logo4"
            />
          </Link>
        </div> */}

        {/* Logo 5 */}
        {/* <div
          style={{ backgroundImage: "url('/about/bg-logo-02.webp')" }}
          className=" z-[1] w-[420px] h-[420px] bg-cover bg-no-repeat flex items-center justify-center 
                 hover:-translate-y-6 transition-all duration-500 ease-in-out animate-clockwise mt-[-110px] " 
        >
          <Link href="/about/#" className="flex items-center justify-center">
            <Image
              src="/about/logo-05.webp"
              width={200}
              height={95}
              alt="logo5"
            />
          </Link>
        </div> */}

        {/* Logo 6 */}
        {/* <div
          style={{ backgroundImage: "url('/about/bg-logo-03.webp')" }}
          className=" z-[2] w-[308px] h-[308px] bg-cover bg-no-repeat flex items-center justify-center 
                 hover:-translate-y-6 transition-all duration-500 ease-in-out animate-clockwise mt-[-280px] ml-[-60px] "
        >
          <Link href="/about/#" className="flex items-center justify-center">
            <Image
              src="/about/logo-06.webp"
              width={132}
              height={95}
              alt="logo6"
            />
          </Link>
        </div> */}
      </div>
    </section>
    // <section className="overflow-x-hidden ">
    //   <div className=" flex relative overflow-visible">
    //     <div
    //       style={{
    //         backgroundImage: "url('/about/bg-logo-01.webp')",
    //       }}
    //       className="z-[3] w-full max-w-[340px] h-[340px] bg-cover bg-no-repeat bg-[position:0] flex item-center justify-center hover:-translate-y-6 transition-all duration-500 ease-in-out mt-[-144px] ml-[-80px] animate-anticlockwise "
    //     >
    //       <Image
    //         src={"/about/logo-01.svg"}
    //         width={160}
    //         height={95}
    //         alt="logo1"
    //       />
    //     </div>
    //     <div
    //       style={{
    //         backgroundImage: "url('/about/bg-logo-02.webp')",
    //       }}
    //       className="z-[1] w-full max-w-[420px] h-[420px] bg-cover bg-no-repeat bg-[position:0] flex item-center justify-center hover:-translate-y-6 transition-all duration-500 ease-in-out mt-[-174px] ml-[-96px] animate-clockwise relative "
    //     >
    //       <Link href={"/about/#"} className="flex items-center justify-center">
    //         <Image
    //           src={"/about/logo-02.webp"}
    //           width={200}
    //           height={95}
    //           alt="logo1"
    //         />
    //       </Link>
    //     </div>
    //     <div
    //       style={{
    //         backgroundImage: "url('/about/bg-logo-03.webp')",
    //       }}
    //       className="z-[2] w-full max-w-[308px] h-[308px] bg-cover bg-no-repeat bg-[position:0] flex item-center justify-center hover:-translate-y-6 transition-all duration-500 ease-in-out mt-[-219px] ml-[-96px] animate-anticlockwise relative"
    //     >
    //       <Link href={"/about/#"} className="flex items-center justify-center">
    //         <Image
    //           src={"/about/logo-03.webp"}
    //           width={160}
    //           height={40}
    //           alt="logo1"
    //         />
    //       </Link>
    //     </div>
    //     <div
    //       style={{
    //         backgroundImage: "url('/about/bg-logo-01.webp')",
    //       }}
    //       className="z-[3] w-full max-w-[340px] h-[340px] bg-cover bg-no-repeat bg-[position:0] flex item-center justify-center hover:-translate-y-6 transition-all duration-500 ease-in-out mt-[-146px] ml-[-72px] animate-anticlockwise relative"
    //     >
    //       <Link href={"/about/#"} className="flex items-center justify-center">
    //         <Image
    //           src={"/about/logo-04.webp"}
    //           width={160}
    //           height={75}
    //           alt="logo1"
    //         />
    //       </Link>
    //     </div>
    //     <div
    //       style={{
    //         backgroundImage: "url('/about/bg-logo-02.webp')",
    //       }}
    //       className="z-[1] w-full max-w-[420px] h-[420px] bg-cover bg-no-repeat bg-[position:0] flex item-center justify-center hover:-translate-y-6 transition-all duration-500 ease-in-out mt-[-208px] ml-[-106px] animate-clockwise relative"
    //     >
    //       <Link href={"/about/#"} className="flex items-center justify-center">
    //         <Image
    //           src={"/about/logo-05.webp"}
    //           width={200}
    //           height={95}
    //           alt="logo1"
    //         />
    //       </Link>
    //     </div>
    //     <div
    //       style={{
    //         backgroundImage: "url('/about/bg-logo-03.webp')",
    //       }}
    //       className="z-[2] w-full max-w-[308px] h-[308px] bg-cover bg-no-repeat bg-[position:0] flex item-center justify-center hover:-translate-y-6 transition-all duration-500 ease-in-out mt-[-160px] ml-[-96px] animate-clockwise relative"
    //     >
    //       <Link href={"/about/#"} className="flex items-center justify-center">
    //         <Image
    //           src={"/about/logo-06.webp"}
    //           width={132}
    //           height={95}
    //           alt="logo1"
    //         />
    //       </Link>
    //     </div>
    //   </div>
    // </section>
  );
};
