"use client";
import React from "react";
import { Loader2, XCircle } from "lucide-react";
import { Icons } from "./Icons";
import Link from "next/link";
import { buttonVariants } from "./ui/button";

interface VerifyEmailProps {
  token: string;
}
export default function VerifyEmail({ token }: VerifyEmailProps) {
  console.log("Token: ", token);
  // Verify if there is a token
  const error = "";
  const loading = "";
  const data = "data";

  if (error) {
    return (
      <div className="flex flex-col items-center gap-2">
        <XCircle className="h-8 w-8 text-red-600" />
        <h3 className="font-semibold text-xl">There was a problem</h3>
        <p className="text-muted-foreground text-sm">
          This token is not valid or might be expired. Please try again.
        </p>
      </div>
    );
  }
  if (loading) {
    return (
      <div className="flex flex-col items-center gap-2">
        <Loader2 className="animate-spin h-8 w-8 text-zinc-300" />
        <h3 className="font-semibold text-xl">Verifying...</h3>
        <p className="text-muted-foreground text-sm">
          This won&apos;t take long
        </p>
      </div>
    );
  }

  if (data) {
    return (
      <div className="flex h-full flex-col items-center justify-center">
        <div className="relative mb-4 h-60 w60 text-muted-foreground">
          <Icons.emailVerified className="h-full w-full"></Icons.emailVerified>
        </div>
        <h3 className="font-semibold text-xl">You&apos; are all set</h3>
        <p className="text-muted-foreground text-center mt-1">
          Thank you for verifying your email.
        </p>
        <Link className={buttonVariants({ className: "mt-4" })} href="/sign-up">
          Sign in
        </Link>
      </div>
    );
  }
}
