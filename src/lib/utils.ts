import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { APIResponseData } from "./types/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(
  price: number | string,
  options: {
    currency?: "USD" | "UGX";
    notation?: Intl.NumberFormatOptions["notation"];
  } = {}
) {
  const { currency = "USD", notation = "compact" } = options;

  const numericPrice = typeof price === "string" ? parseFloat(price) : price;

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    notation,
    maximumFractionDigits: 2,
  }).format(numericPrice);
}

export const getImageUrls = (
  data: APIResponseData<"plugin::upload.file">[] | null | undefined
) => {
  return data?.map((image) => image.attributes.url) || [];
};
