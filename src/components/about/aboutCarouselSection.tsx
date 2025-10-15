import React from 'react'
import { Wrapper } from '../wrapper'
import { HoverCarousel } from '../HomePage/hoverCarousel'

export const AboutCarouselSection = () => {
  return (
    <div>
        <Wrapper>
            <div className="py-[80px] xs:py-[120px] md:py-[160px]">
                <HoverCarousel type="about"/>
            </div>
        </Wrapper>
    </div>
  )
}
