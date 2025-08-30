"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
import { signInWithPopup } from "firebase/auth";

import { auth, googleProvider } from "@/lib/firebase"; // 👈 import firebase setup

const LoginPage = () => {
  const router = useRouter();

  const handleLogin = async (provider: string) => {
    if (provider === "Google") {
      try {
        await signInWithPopup(auth, googleProvider);
        alert("Logged in with Google successfully!");
        router.push("/");
      } catch (error) {
        console.error("Google login error:", error);
        alert("Google login failed.");
      }
    } else {
      alert(`Logged in with ${provider} (simulated)`);
      router.push("/");
    }
  };

  return (
    <div className="p-4 h-[calc(100vh-6rem)] md:h-[calc(100vh-9rem)] flex items-center justify-center">
      {/* BOX */}
      <div className="h-full shadow-2xl rounded-md flex flex-col md:flex-row md:h-[90%] md:w-full lg:w-[60%] 2xl:w-1/2">
        {/* IMAGE CONTAINER */}
        <div className="relative h-1/3 w-full md:h-full md:w-1/2">
          <Image
            src="/tempory/login.png"
            alt="Login"
            fill
            className="object-cover"
          />
        </div>
        {/* FORM CONTAINER */}
        <div className="p-10 flex flex-col gap-8 md:w-1/2">
          <h1 className="font-bold text-xl xl:text-3xl">Welcome</h1>
          <p>Log into your account or create a new one using social buttons</p>

          <button
            onClick={() => handleLogin("Google")}
            className="flex gap-4 p-4 ring-1 ring-amber-900/20 rounded-md"
          >
            <Image
              src="/tempory/google.png"
              alt="Google"
              width={20}
              height={20}
              className="object-contain"
            />
            <span>Sign in with Google</span>
          </button>

          <button
            onClick={() => handleLogin("Facebook")}
            className="flex gap-4 p-4 ring-1 ring-blue-100 rounded-md"
          >
            <Image
              src="/tempory/facebook.png"
              alt="Facebook"
              width={20}
              height={20}
              className="object-contain"
            />
            <span>Sign in with Facebook</span>
          </button>

          <p className="text-sm">
            Have a problem?
            <Link className="underline" href="/contact">
              {" "}
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
