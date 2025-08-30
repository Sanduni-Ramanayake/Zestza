"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; // Use this for App Router

type Props = {
  price: number;
  id: number;
  options?: { title: string; additionalPrice: number }[];
};

const Price = ({ price, id, options }: Props) => {
  const [total, setTotal] = useState(price);
  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState(0);
  const router = useRouter(); // Initialize router

  useEffect(() => {
    setTotal(
      quantity * (options ? price + options[selected].additionalPrice : price)
    );
  }, [quantity, selected, options, price]);

  const handleAddToCart = () => {
    // In real apps, you'd update cart state here
    router.push("/cart"); // Navigate to cart page
  };

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold">${total.toFixed(2)}</h2>

      {/* OPTIONS CONTAINER */}
      <div className="flex gap-4">
        {options?.map((option, index) => (
          <button
            key={option.title}
            className="min-w-[6rem] p-2 ring-1 ring-amber-950 rounded-md"
            style={{
              background: selected === index ? "rgb(120, 53, 15)" : "white",
              color: selected === index ? "white" : "black",
            }}
            onClick={() => setSelected(index)}
          >
            {option.title}
          </button>
        ))}
      </div>

      {/* QUANTITY AND ADD BUTTON CONTAINER */}
      <div className="flex justify-between items-center ">
        {/* QUANTITY */}
        <div className="flex justify-between w-full p-3 ring-1 ring-black">
          <span>Quantity</span>
          <div className="flex gap-4 items-center">
            <button
              onClick={() => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))}
            >
              {"-"}
            </button>
            <span>{quantity}</span>
            <button
              onClick={() => setQuantity((prev) => (prev < 9 ? prev + 1 : 9))}
            >
              {"+"}
            </button>
          </div>
        </div>

        {/* CART BUTTON */}
        <button
          onClick={handleAddToCart}
          className="uppercase w-56 bg-amber-900 text-white p-3.5 hover:bg-amber-950 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Price;
