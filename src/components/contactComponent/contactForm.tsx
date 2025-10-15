"use client";
import React, { useEffect } from "react";
import { Wrapper } from "../wrapper";
import { Button } from "../ui/button";
import AOS from "aos";
import "aos/dist/aos.css";
export const ContactForm = () => {
  useEffect(() => {
    AOS.init({ once: true, delay: 300, duration: 1000 });
  }, []);
  return (
    <div className="bg-pink-color">
      <Wrapper>
        <div className="max-w-[856px] mx-auto pt-[140px] xs:pt-[232px] pb-[80px] xs:pb-[160px]  ">
          <div className="font-oswald text-neon-color">
            <div className="flex items-center flex-col">
              <h1 className="text-[40px] xs:text-[48px] md:text-[64px] lg:text-[96px] max-w-[791px] mx-auto leading-[1] font-bold mb-[16px] xs:mb-[26px] md:mb-[40px] lg:mb-[56px] tracking-[-1.92px] uppercase " data-aos="fade-up">
                Contact
              </h1>
              <p className="max-w-[444px] mx-auto text-[18px] xs:text-[20px] text-center " data-aos="fade-up">
                Have a question, want to chat, or just want to pop-off about how
                much you love our scoop? Drop us a line here!
              </p>
            </div>
          </div>
          <div className="mt-10">
            <form>
              <div className="grid grid-cols-1 sm:grid-cols-2 font-oswald gap-5 xs:gap-6" data-aos="fade-up">
                <input
                  type="text"
                  placeholder="First Name"
                  className="bg-white-color text-dark-blue  h-[40px] xs:h-[46px] rounded-[100px] text-[16px] xs:text-[20px] leading-[28px] w-full pl-8 xs:pl-10 pr-2  font-oswald outline-none border-[1] border-solid border-[#ccc] "
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="bg-white-color text-dark-blue  h-[48px] xs:h-[46px] rounded-[100px] text-[18px] xs:text-[20px] leading-[28px] w-full pl-8 xs:pl-10 pr-2 font-oswald outline-none border-[1] border-solid border-[#ccc] "

                />
                <input
                  type="number"
                  placeholder="Phone Number"
                  className="bg-white-color text-dark-blue  h-[48px] xs:h-[46px] rounded-[100px] text-[18px] xs:text-[20px] leading-[28px] w-full pl-8 xs:pl-10 pr-2 font-oswald outline-none border-[1] border-solid border-[#ccc] "
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="bg-white-color text-dark-blue  h-[48px] xs:h-[46px] rounded-[100px] text-[18px] xs:text-[20px] leading-[28px] w-full pl-8 xs:pl-10 pr-2 font-oswald outline-none border-[1] border-solid border-[#ccc] "
                />
              </div>
              <textarea
                name="message"
                id="message"
                className="bg-white w-full rounded-3xl outline-none mt-5 xs:mt-6 h-[200px] p-5 text-dark-blue text-[18px] xs:text-[20px] font-oswald "
                data-aos="fade-up"
              ></textarea>

              <Button
                variant={"default"}
                className="h-auto! p-[10px_30px]! cursor-pointer bg-neon-color text-dark-blue font-oswald text-[18px] xs:text-[20px] rounded-[100px] hover:bg-dark-blue hover:text-neon-color mx-auto text-center flex mt-5  xs:mt-6"
                data-aos="fade-up"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};
