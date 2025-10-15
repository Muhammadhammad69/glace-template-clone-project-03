"use client"
import React from 'react'
import { BlogPageCarousel } from './BlogPageCarousel'
import { BlogsContent } from './blogs'

export const Main = ({blogType}: {blogType:string}) => {
  return (
    <>
    <BlogPageCarousel />
    <BlogsContent blogType={blogType}  />
    </>
  )
}
