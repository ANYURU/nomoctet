"use server";
import { APIResponseCollection } from "../../types/types";

type ProductResponse = {
  ok: boolean;
  message?: string;
  data?: Product;
};

export type Product = APIResponseCollection<"api::product.product">;

export async function getProduct(productId: string): Promise<ProductResponse> {
  // Testing delays in the network to render suspense UI.
  //   await new Promise((resolve) => setTimeout(resolve, 500));

  const query = `
    query getProductById($productId: ID!) {
      product(id: $productId) {
        data {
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
          productId: parseInt(productId),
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
      const { product } = data;
      return {
        ok: true,
        data: product,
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
