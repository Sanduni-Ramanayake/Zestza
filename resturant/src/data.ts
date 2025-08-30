// Product Types
export type Product = {
  id: number;
  title: string;
  desc?: string;
  img?: string;
  price: number;
  options?: { title: string; additionalPrice: number }[];
};

// Pizza Types (alias)
export type Pizza = Product;
export type Pizzas = Pizza[];

// Pizza List
export const pizzas: Pizzas = [
  {
    id: 1,
    title: "Ocean Breeze",
    desc: "Topped with shrimp, garlic cream sauce, parsley, and a splash of lemon zest for a coastal twist.",
    img: "/tempory/seafood.png",
    price: 28.9,
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 4 },
      { title: "Large", additionalPrice: 6 },
    ],
  },
  {
    id: 2,
    title: "Sunset Garden",
    desc: "Loaded with fresh spinach, cherry tomatoes, mushrooms, and basil on a garlic butter crust.",
    img: "/tempory/vegi.png",
    price: 22.9,
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 3.5 },
      { title: "Large", additionalPrice: 5.5 },
    ],
  },
  {
    id: 3,
    title: "Golden Harvest",
    desc: "A wholesome blend of roasted corn, caramelized onions, cheddar, and a touch of honey drizzle.",
    img: "/tempory/corn.png",
    price: 25.0,
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 4 },
      { title: "Large", additionalPrice: 6 },
    ],
  },
  {
    id: 4,
    title: "Forest Fungi",
    desc: "Earthy mushrooms, creamy white sauce, mozzarella, and fresh parsley create a rich, savory slice.",
    img: "/tempory/mashroom.png",
    price: 24.5,
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 4 },
      { title: "Large", additionalPrice: 5.5 },
    ],
  },
  {
    id: 5,
    title: "Crimson Smoke",
    desc: "Smoked beef strips, paprika, red onions, and a touch of chili oil for a fiery finish.",
    img: "/tempory/crimson.png",
    price: 27.5,
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 3.5 },
      { title: "Large", additionalPrice: 6 },
    ],
  },
  {
    id: 6,
    title: "Fiery Volcano",
    desc: "A bold mix of spicy chicken, red chilies, and hot sauce over melted mozzarella for heat lovers.",
    img: "/tempory/Fiery.png",
    price: 23.5,
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 4 },
      { title: "Large", additionalPrice: 6 },
    ],
  },
];

// Single Product (used in detail page)
export const singleProduct: Product = {
  id: 6,
  title: "Fiery Volcano",
  desc: "A bold mix of spicy chicken, red chilies, and hot sauce over melted mozzarella for heat lovers.",
  img: "/tempory/Fiery.png",
  price: 23.5,
  options: [
    { title: "Small", additionalPrice: 0 },
    { title: "Medium", additionalPrice: 4 },
    { title: "Large", additionalPrice: 6 },
  ],
};

// Menu Type
export type Menu = {
  id: number;
  slug: string;
  title: string;
  desc?: string;
  img?: string;
  color: string;
}[];

// Menu List
export const menu: Menu = [
  {
    id: 1,
    slug: "classic",
    title: "Classic Cravings",
    desc: "Timeless favorites loaded with rich tomato sauce, stretchy mozzarella, and iconic toppings.",
    img: "/tempory/classic2.png",
    color: "white",
  },
  {
    id: 2,
    slug: "veggie",
    title: "Garden Fresh",
    desc: "Fresh, colorful vegetables and aromatic herbs on a buttery crust pizza with a wholesome twist. ",
    img: "/tempory/garden .png",
    color: "green",
  },

  {
    id: 3,
    slug: "spicy",
    title: "Hot & Fiery",
    desc: "Spicy meats, blazing peppers, and bold sauces crafted for heat lovers and thrill seekers.",
    img: "/tempory/spicy.png",
    color: "red",
  },
];
