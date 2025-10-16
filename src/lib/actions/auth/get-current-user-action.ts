"use server";

import {
  TAuthCredentialsValidator,
  AuthCredentialsValidator,
} from "../../validators/account-credential-validators";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function getCurrentUser() {
  try {
    const JWT = cookies().get("jwt")?.value ?? null;
    const response = await fetch("http://localhost:1337/graphql", {
      method: "POST",
      mode: "cors",
      body: JSON.stringify({
        query: `
          query { me { id username email } }
          `,
      }),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${JWT}`,
      },
    });

    const data = await response.json();

    if (response.ok && data.errors) {
      const error_message =
        data.errors?.[0]?.message ??
        "There was an error registering the user. Please try again later";

      return {
        ok: false,
        message: error_message,
      };
    }

    if (response.ok && data) {
      return {
        ok: true,
        message: "Successfully logged in",
      };
    }
  } catch (error) {
    console.log("Error: ", error);
    return {
      ok: false,
      message: "Server Error. Please try again later.",
    };
  }
}
