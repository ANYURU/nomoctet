"use server";

import {
  TAuthCredentialsValidator,
  AuthCredentialsValidator,
} from "../../validators/account-credential-validators";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function registerAction(data: TAuthCredentialsValidator) {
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
              register(
                input: {
                  username: "${email}"
                  email: "${email}"
                  password: "${password}"
                }
              ) {
                jwt
                user {
                  username
                  email
                }
              }
            }
          `,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      console.log(response.ok);

      if (response.ok && data.errors) {
        const error_message =
          data.errors?.[0]?.message ??
          "There was an error registering the user. Please try again later";

        return {
          ok: false,
          message: error_message,
        };
      }

      if (response.ok && data?.data) {

        // cookies().set("jwt", data.data.register.jwt);
        console.log("Data: ", JSON.stringify(data.data, null, 2));
        // Query the email verification endpoint.

        return {
          ok: true,
          message: "Verification sent",
        };
      }
    } catch (error) {
      return {
        ok: false,
        message:
          (error as Error)?.message ??
          "There was an error registering the user. Please try again later.",
      };
    }
  }
}
