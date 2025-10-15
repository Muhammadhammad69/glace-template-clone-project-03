import React from 'react'
import { WaveComponent } from '../waveComponent'

export const BlogDetailedHeroSection = ({bgImage}:{bgImage:string}) => {
  return (
    <section className="overflow-clip">
          <div
            className="bg-center bg-cover relative w-full h-[360px]  lg:h-[600px] max-h-[480px] lg:max-h-[600px] bg-no-repeat flex flex-col"
            style={{
              backgroundImage: `url(${bgImage})`,
            }}
          ></div>
          <div
          
          className="h-[40px] mt-[-24px] text-white">
            <WaveComponent />
            
          </div>
        </section>
  )
}
