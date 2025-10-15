import { Wrapper } from '@/components/wrapper'
import React from 'react'

export const HeroSection = ({mainHeading, desc}:{mainHeading:string, desc: string}) => {
  return (
    <div className='bg-pink-color'>
         <Wrapper>
            <div className="pt-[220px] pb-[180px] text-neon-color font-oswald">
                <h1 className="text-[40px] xs:text-[48px] md:text-[64px] lg:text-[96px] max-w-[791px] mx-auto leading-[1] font-bold mb-[16px] xs:mb-[26px] md:mb-[40px] lg:mb-[56px] tracking-[-1.92px] uppercase text-center  " >
                {mainHeading}
              </h1>
                <p className="max-w-[444px] mx-auto text-[18px] xs:text-[20px] text-center capitalize font-normal" >
               {desc}
              </p>
            </div>
        </Wrapper>
    </div>
  )
}
