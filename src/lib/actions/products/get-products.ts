"use server";
import { APIResponseCollection } from "../../types/types";

type ProductResponse = {
  ok: boolean;
  message?: string;
  data?: Product;
};

export type Product = APIResponseCollection<"api::product.product">;

export async function fetchProducts(
  start: number = 0,
  limit: number = 4
): Promise<ProductResponse> {
  // Testing delays in the network to render suspense UI.
  // await new Promise((resolve) => setTimeout(resolve, 500));

  const query = `
    query fetchProducts($limit: Int!, $start: Int!) {
      products(pagination: { start: $start, limit: $limit }) {
        data {
          id
          attributes {
            name
            price
            status
            currency
            slug
            description
            type {
              data {
                attributes {
                  name
                }
              }
            }
            resource {
              data {
                attributes {
                  name
                  url
                  previewUrl
                }
              }
            }
            images {
              data {
                attributes {
                  url
                }
              }
            }
          }
        }
        meta {
          pagination {
            page
            pageSize
            total
            pageCount
          }
        }
      }  
    }
  
  `;
  try {
    // const JWT = cookies().get("jwt")?.value ?? "null";
    const response = await fetch("http://localhost:1337/graphql", {
      method: "POST",
      mode: "cors",
      body: JSON.stringify({
        query,
        variables: {
          start,
          limit,
        },
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const { data, errors } = await response.json();

    if (response.ok && errors) {
      const error_message =
        errors?.[0]?.message ??
        "There was an error registering the user. Please try again later";

      return {
        ok: false,
        message: error_message,
      };
    }

    if (response.ok && data) {
      const { products } = data;
      return {
        ok: true,
        data: products,
      };
    }

    return { ok: false };
  } catch (error) {
    return {
      ok: false,
      message: "Server Error. Please try again later.",
    };
  }
}
