import React from "react";
import ProductListing from "@/components/ProductListing";
import { fetchProducts } from "@/lib/actions/products/get-products";

const Products = async () => {
  const { data } = await fetchProducts();
  const products = data?.data ?? null;

  return (
    <>
      {products &&
        products.map((product, index: number) => {
          return (
            <ProductListing key={product?.id} product={product} index={index} />
          );
        })}
    </>
  );
};

export default Products;
