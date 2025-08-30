import { pizzas } from "@/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const CategoryPage = () => {
  return (
    <div className="p-4 bg-whitemin-h-screen">
      <h1 className="text-4xl font-bold text-center text-amber-950 mb-10 tracking-wide drop-shadow-sm">
        Explore Our Delicious Pizza Range
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {pizzas.map((item) => (
          <Link
            key={item.id}
            href={`/product/${item.id}`}
            className="bg-white shadow-xl rounded-2xl overflow-hidden hover:scale-105 transition-transform group"
          >
            {/* IMAGE */}
            {item.img && (
              <div className="relative w-full h-60 bg-amber-900/10">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-contain p-4"
                />
              </div>
            )}

            {/* DETAILS */}
            <div className="p-4 space-y-2">
              <h2 className="text-2xl font-bold uppercase text-amber-950">
                {item.title}
              </h2>
              <p className="text-base font-medium text-amber-950">
                {item.desc}
              </p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-lg font-semibold text-amber-950">
                  ${item.price}
                </span>
                <button className="bg-amber-900 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-amber-950 transition-all hidden group-hover:block">
                  Add to Cart
                </button>
              </div>
            </div>

            {/* RIBBON TAG */}
            {item.price > 20 && (
              <div className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded-full">
                Premium
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
