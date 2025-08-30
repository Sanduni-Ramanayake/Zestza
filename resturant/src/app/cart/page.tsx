import Image from "next/image";
import React from "react";
import Link from "next/link";

const CartPage = () => {
  return (
    <div className="h-[calc(100vh-6rem)] md:h-[calc(100vh-9rem)] flex flex-col text-amber-950 lg:flex-row">
      {/* PRODUCTS CONTAINER */}
      <div className="h-1/2 p-4 flex flex-col justify-center overflow-scroll lg:h-full lg:w-2/3 2xl:w-1/2 lg:px-20 xl:px-40">
        {/* SINGLE ITEM */}
        <div className="flex items-center justify-between mb-4">
          <Image src="/tempory/Fiery.png" alt="" width={100} height={100} />
          <div className="">
            <h1 className="uppercase text-xl font-bold">Fiery Volcano</h1>
            <span>Large</span>
          </div>
          <h2 className="font-bold">$59.00</h2>
          <span className="cursor-pointer">X</span>
        </div>
        {/* SINGLE ITEM */}
        <div className="flex items-center justify-between mb-4">
          <Image src="/tempory/crimson.png" alt="" width={100} height={100} />
          <div className="">
            <h1 className="uppercase text-xl font-bold">Crimson Smoke</h1>
            <span>Small</span>
          </div>
          <h2 className="font-bold">$50.90</h2>
          <span className="cursor-pointer">X</span>
        </div>
        {/* SINGLE ITEM */}
        <div className="flex items-center justify-between mb-4">
          <Image src="/tempory/vegi.png" alt="" width={120} height={110} />
          <div className="">
            <h1 className="uppercase text-xl font-bold">Sunset Garden</h1>
            <span>Large</span>
          </div>
          <h2 className="font-bold">$82.50</h2>
          <span className="cursor-pointer">X</span>
        </div>
      </div>
      {/* PAYMENT CONTAINER */}
      <div className="h-1/2 p-4 bg-amber-950/5 flex flex-col gap-4 justify-center lg:h-full lg:w-1/3 2xl:w-1/2 lg:px-20 xl:px-20 2xl:text-xl 2xl:gap-6">
        <div className="flex justify-between">
          <span className="">Subtotal (3 items)</span>
          <span className="">$192.40</span>
        </div>
        <div className="flex justify-between">
          <span className="">Service Cost</span>
          <span className="">$0.00</span>
        </div>
        <div className="flex justify-between">
          <span className="">Delivery Cost</span>
          <span className="text-green-500">FREE!</span>
        </div>
        <hr className="my-2" />
        <div className="flex justify-between">
          <span className="font-bold">TOTAL(INCL. VAT)</span>
          <span className="font-bold">$192.40</span>
        </div>
        <Link
          href="/checkout"
          className="bg-amber-900 text-white p-3 rounded-md w-1/2 self-end text-center hover:bg-amber-950 transition"
        >
          CHECKOUT
        </Link>
      </div>
    </div>
  );
};

export default CartPage;
