import React from "react";
import Image from "next/image";
import CountDown from "./CountDown";

function Offer() {
  return (
    <div className="bg-black/90 h-screen flex flex-col md:flex-row md:justify-between  md:bg-[url('/offerBg.png')] md:h-[70vh]">
      {/*text container*/}
      <div className="flex-1 flex flex-col items-center justify-center  text-center gap-8 p-6 ">
        <h1 className="text-white text-5xl font-bold xl:text-6xl">
          Cheesy Combo Blast
        </h1>
        <p className="text-white  md:text-xl xl:text-xl">
          Enjoy our limited-time offer: a personal Margherita pizza paired with
          crispy garlic bread and a chilled drink perfect for a solo treat or
          quick lunch!
        </p>

        <CountDown />
        <button className="bg-amber-900 text-white px-4 py-2 rounded-md hover:bg-amber-950 shadow-[0_1px_1px_white] transition-colors">
          Order Now
        </button>
      </div>

      {/*image container*/}
      <div className="flex-1 w-full relative md:h-full">
        <Image
          src="/tempory/offer.png"
          alt="Offer Image"
          fill
          className="object-contain"
        />
      </div>

      {/*text container*/}
      <div className=""></div>
    </div>
  );
}

export default Offer;
