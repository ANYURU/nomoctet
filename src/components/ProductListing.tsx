"use client";
import { APIResponseData } from "@/lib/types/types";
import { Skeleton } from "./ui/skeleton";
import Link from "next/link";
import { cn, formatPrice } from "@/lib/utils";
import { useState, useEffect } from "react";
import ImageSlider from "./ImageSlider";

type ProductListingProps = {
  product: APIResponseData<"api::product.product"> | null;
  index: number;
};

const ProductListing = ({ product, index }: ProductListingProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, index * 75);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return <ProductPlaceholder />;

  const productImages = product?.attributes.images
    ?.data as unknown as APIResponseData<"plugin::upload.file">[];
  const productUrls = productImages.map(
    (image: APIResponseData<"plugin::upload.file">) =>
      `http://localhost:1337${image.attributes.url}`
  );

  return (
    <Link
      href={`/products/${product?.id}`}
      className={cn("invisible h-full w-full cursor-pointer group/main", {
        "visible aminate-in fade-in-5": isVisible,
      })}
    >
      <div className="flex flex-col w-full">
        <ImageSlider urls={productUrls} />
        <h3 className="mt-4 font-medium font-raleway text-sm text-gray-700">
          {product?.attributes.name}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {product?.attributes.type?.data.attributes.name}
        </p>
        <p className="mt-1 font-medium text-sm text-gray-900">
          {formatPrice(product?.attributes.price ?? 0)}
        </p>
      </div>
    </Link>
  );
};

export const ProductPlaceholder = () => {
  return (
    <div className="flex flex-col w-full">
      <div className="relative bg-zinc-10 aspect-square w-full overflow-hidden rounded-xl">
        <Skeleton className="h-full w-full" />
      </div>
      <Skeleton className="mt-4 w-2/3 h-4 rounded-lg" />
      <Skeleton className="mt-2 w-16 h-4 rounded-lg" />
      <Skeleton className="mt-2 w-12 h-4 rounded-lg" />
    </div>
  );
};

export default ProductListing;
