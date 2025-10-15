import React from 'react'
import { HeroSection } from './heroSection'
import {ProductDetailedPage} from './productDetailedPage'
import { YouMayAlsoLike } from './youMayAlsoLike'
import { ProductType } from '../type'
import { ProductReviewSection } from './scoopOfPraise'
export const Main = ({product}:{product:ProductType}) => {
  return (
    <>
    <HeroSection  bgImageD={product.bgImageD} color={product.lightColor}/>
    <ProductDetailedPage  product={product}/>
    <ProductReviewSection color={product.color}/>
    <YouMayAlsoLike color={product.color} />
    </>
  )
}
