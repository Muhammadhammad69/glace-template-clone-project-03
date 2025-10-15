import React from "react";
import { Wrapper } from "./wrapper";
import Image from "next/image";
import { Button } from "./ui/button";
import Link from "next/link";
export const NotFoundPage = () => {
  return (
    <div className="bg-pink-color">
      <Wrapper>
        <div className="w-full min-h-screen flex flex-col items-center justify-center my-auto text-neon-color font-oswald">
          <div className = " text-[280px] font-bold  flex items-center justify-center">
            <h1>4</h1>
            <div>
                <Image
                src={"/404.webp"}
                width={235}
                height={235}
                alt="404"
                className="animate-clockwise"
                />
            </div>
            <h1>4</h1>
          </div>
          <h2 className="font-bold text-[48px] leading-[1]  ">Something went wrong</h2>
          <h4 className = "text-[18px] leading-[1.4] my-6"> This page is missing or you assembled the link correctly.</h4>
          <Link href={"/"} >
          <Button  variant={"customOne"}>
            Back To Home
          </Button>
          </Link>
        </div>
      </Wrapper>
    </div>
  );
};
