import React from 'react'
import { AboutHeroSection } from './heroSection'
import { AboutContent } from './aboutContent'
import { LogoSection } from './logoSection'
import { AboutCarouselSection } from './aboutCarouselSection'
import { AboutCofounder } from './aboutCofounder'

export const Main = () => {
  return (
    <>
    <AboutHeroSection />
    <AboutContent />
    <LogoSection />
    <AboutCarouselSection />
    <AboutCofounder />
    </>
  )
}
