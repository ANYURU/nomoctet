"use server";

import {
  TAuthCredentialsValidator,
  AuthCredentialsValidator,
} from "../../validators/account-credential-validators";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAction(data: TAuthCredentialsValidator) {
  const { email, password } = data;

  if (!email) {
    return {
      ok: false,
      message: "Email not provided",
    };
  }

  if (!password) {
    return {
      ok: false,
      message: "Password not provided",
    };
  }

  const result = AuthCredentialsValidator.safeParse(data);

  if (!result.success) {
    const {
      fieldErrors: { email, password },
    } = result.error.flatten();

    if (email) {
      const error_message = email[0];
      return {
        ok: false,
        message: error_message,
      };
    }

    if (password) {
      const error_message = password[0];
      return {
        ok: false,
        message: error_message,
      };
    }
  } else {
    try {
      const response = await fetch("http://localhost:1337/graphql", {
        method: "POST",
        mode: "cors",
        body: JSON.stringify({
          query: `
            mutation {
              login(input: { identifier: ${email}, password: ${password} }) {
                jwt
              }
            }
          `,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();
      console.log("Data: ", JSON.stringify(data, null, 2));

      if (!response.ok && data.error) {
        return {
          ok: false,
          message: data.error.message,
        };
      }

      if (response.ok && data.jwt) {
        cookies().set("jwt", data.jwt);
      }
    } catch (error) {
      console.error("sign up error: ", JSON.stringify(error, null, 2));
      return {
        ok: false,
        message: "An error occured on the server. Please try again later.",
      };
    }

    redirect("/dashboard");
  }
}
