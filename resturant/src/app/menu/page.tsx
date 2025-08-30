import { menu } from "@/data";
import Link from "next/link";
import React from "react";

const extraMenuImages = [
  {
    id: 1,
    title: "Desserts",
    desc: "Sweet treats to end your meal perfectly.",
    img: "/tempory/dessert2.png",
  },
  {
    id: 2,
    title: "Drinks",
    desc: "Refreshing beverages to complement your pizza.",
    img: "/tempory/drinks.png",
  },
  {
    id: 3,
    title: "Special Offers",
    desc: "Exclusive deals and combos you can't miss.",
    img: "/tempory/combo.png",
  },
];

const MenuPage = () => {
  return (
    <div className="p-10 lg:px-20 xl:px-40 min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] bg-amber-900/5">
      {/* Header Section */}
      <header className="mb-12 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-amber-950 mb-4">
          Explore Our Delicious Menu
        </h1>
        <p className="text-md text-gray-700">
          Discover a variety of handcrafted pizzas, fresh sides, drinks, and
          exclusive offers designed to delight your taste buds. Whether you love
          classic flavors or adventurous toppings, we have something special for
          you ! 🍕
        </p>
      </header>

      {/* Main Menu Cards */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-16">
        {menu.map((category) => (
          <Link
            href={`/menu/${category.slug}`}
            key={category.id}
            className={`relative overflow-hidden w-full md:w-1/3 h-[20rem] rounded-xl shadow-2xl transition-transform duration-300 hover:scale-105 ${
              category.color === "green"
                ? "bg-green-700"
                : category.color === "red"
                ? "bg-orange-800/90"
                : "bg-white bg-opacity-80 backdrop-blur-md"
            }`}
          >
            <div className="absolute inset-0 z-0 opacity-30 bg-gradient-to-tr from-white/40 to-black/10 pointer-events-none" />
            <div className="relative z-10 h-full flex items-stretch p-6 text-white">
              <div className="flex-1 flex flex-col justify-between pr-4">
                <div>
                  <h1
                    className={`uppercase font-bold text-xl md:text-2xl mb-3 ${
                      category.color === "white"
                        ? "text-gray-900"
                        : "text-white"
                    }`}
                  >
                    {category.title}
                  </h1>
                  <p
                    className={`text-sm opacity-90 mb-4 ${
                      category.color === "white"
                        ? "text-gray-900"
                        : "text-white"
                    }`}
                  >
                    {category.desc}
                  </p>
                </div>
                <button className="w-fit bg-white text-gray-800 font-semibold py-2 px-4 rounded shadow hover:bg-gray-100 transition-colors text-sm">
                  Explore
                </button>
              </div>

              <div className="flex-shrink-0 flex items-end justify-end w-44 h-44">
                <img
                  src={category.img}
                  alt={category.title}
                  className="max-w-full max-h-full object-contain drop-shadow-xl"
                  loading="lazy"
                />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Extra Menu Sections */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-amber-900 mb-8 text-center">
          More Options to Explore
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {extraMenuImages.map(({ id, title, desc, img }) => (
            <div
              key={id}
              className="rounded-xl bg-white shadow-lg p-2  flex flex-col items-center text-center hover:shadow-2xl transition-shadow cursor-pointer"
            >
              <img
                src={img}
                alt={title}
                className="w-80 h-80 object-contain "
                loading="lazy"
              />
              <h3 className="text-xl font-semibold mb-2 text-amber-900">
                {title}
              </h3>
              <p className="text-gray-600 mb-2">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MenuPage;
