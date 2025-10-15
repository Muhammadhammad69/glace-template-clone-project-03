import React from 'react'
import { BlogDetailedHeroSection } from './heroSection'
import { BlogContent } from './blogContent'
import { BlogType } from '../type'

export const Main = ({blog}:{blog:BlogType}) => {
  return (
    <>
    <BlogDetailedHeroSection bgImage={blog.bgImage} />
    <BlogContent blog={blog} />
    </>
  )
}
