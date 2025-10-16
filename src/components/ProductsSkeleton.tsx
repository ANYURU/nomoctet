import React from "react";
import { ProductPlaceholder } from "./ProductListing";

const ProductsSkeleton = () => {
  const FALLBACK_LIMIT = 4;

  return (
    <>
      {new Array(FALLBACK_LIMIT).fill(0).map((_, index) => (
        <ProductPlaceholder key={index} />
      ))}
    </>
  );
};

export default ProductsSkeleton;
