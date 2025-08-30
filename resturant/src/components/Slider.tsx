"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import Link from "next/link"; // ✅ ADDED THIS

const data = [
  {
    id: 1,
    title: "Oven-baked freshness, crispy bites, and sizzling hot flavors",
    image: "/tempory/pizza1.jpg",
  },
  {
    id: 2,
    title: "Fresh pizza at your doorstep anytime, anywhere in Sri Lanka",
    image: "/tempory/pizza_delivery.jpg",
  },
  {
    id: 3,
    title: "Perfect slices made for sharing with the ones you love",
    image: "/tempory/pizza3.png",
  },
];

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () =>
        setCurrentSlide((prev) => (prev === data.length - 1 ? 0 : prev + 1)),
      4000
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] md:h-[calc(100vh-9rem)] lg:flex-row bg-amber-950/5">
      {/* TEXT CONTAINER */}
      <div className="flex-1 flex items-center justify-center flex-col gap-8 text-puple-500 font-semibold">
        <h1 className="text-4xl text-center p-4 md:p-10 md:text-5xl xl:text-6xl ">
          {data[currentSlide].title}
        </h1>

        {/* ✅ Correctly wrapped with Link */}
        <Link href="/menu">
          <button className="px-8 py-3 rounded-lg bg-amber-900 text-white hover:bg-amber-950 transition-colors font-semibold shadow">
            Order Now
          </button>
        </Link>
      </div>

      {/* IMAGE CONTAINER */}
      <div className="w-full flex-1 relative">
        <Image
          src={data[currentSlide].image}
          alt=""
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
};

export default Slider;
