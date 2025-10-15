import { Main } from "@/components/dynamicProductComp/main";
import React from "react";
import products from "@/components/products.json";
import { slug } from "@/utils/helperFunction";
const Product = async ({
  params,
}: {
  params: Promise<{ product: string }>;
}) => {
  const resolvedParams = await params;
  
  const product = products.filter(
    (p) => slug(p.title) === resolvedParams.product
  )[0];
  return (
    <>
      <Main product={product} />
    </>
  );
};

export default Product;
