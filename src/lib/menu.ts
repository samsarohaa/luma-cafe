export type MenuItem = {
  name: string;
  description: string;
  price: number | { from: number; to: number };
  popular?: boolean;
  image?: string;
  alt?: string;
  note?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  kicker: string;
  description: string;
  image: string;
  imageAlt: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "espresso",
    label: "Espresso",
    kicker: "The LUMA brew",
    description: "Straight, polished, and made for a pause.",
    image: "/images/luma/menu/latte.jpg",
    imageAlt: "Latte art in two ceramic cups at LUMA Café",
    items: [
      {
        name: "Espresso",
        description: "Short, dark and confidently pulled.",
        price: 149,
        popular: true,
      },
      {
        name: "Americano",
        description: "A clean, long cup with a deep roast finish.",
        price: 159,
      },
      {
        name: "Cappuccino",
        description: "Velvety milk foam, balanced espresso and warmth.",
        price: 179,
        image: "/images/luma/menu/coffee-pancakes.jpg",
        alt: "Cappuccino with latte art beside pancakes",
      },
    ],
  },
  {
    id: "coffee",
    label: "Coffee",
    kicker: "Soft edge, full flavour",
    description: "Milky classics for slow conversations and longer workdays.",
    image: "/images/luma/menu/latte.jpg",
    imageAlt: "Two creamy coffee cups with latte art",
    items: [
      {
        name: "Latte",
        description: "Silky steamed milk meets a mellow espresso core.",
        price: 189,
        popular: true,
      },
      {
        name: "Flat White",
        description: "A compact, creamy coffee with a stronger espresso presence.",
        price: 189,
      },
      {
        name: "Mocha",
        description: "Espresso, chocolate and soft milk foam in one indulgent cup.",
        price: 199,
      },
    ],
  },
  {
    id: "cold-coffee",
    label: "Cold coffee",
    kicker: "Cool down beautifully",
    description: "Icy pours, frappes and a little extra comfort.",
    image: "/images/luma/menu/coffee-pancakes.jpg",
    imageAlt: "Coffee and pancakes served at LUMA Café",
    items: [
      {
        name: "Classic Cold Coffee",
        description: "A familiar, frothy favourite served chilled.",
        price: 189,
        popular: true,
      },
      {
        name: "Caramel Frappe",
        description: "Creamy coffee with a lush caramel finish.",
        price: 229,
      },
      {
        name: "Irish Cold Coffee",
        description: "A rich, chilled coffee with an Irish-style profile.",
        price: 229,
      },
      {
        name: "Brownie Frappe",
        description: "Chocolate-forward, blended and unapologetically decadent.",
        price: 249,
      },
    ],
  },
  {
    id: "tea",
    label: "Tea",
    kicker: "A lighter ritual",
    description: "A concise, bright tea moment—easy to return to.",
    image: "/images/luma/menu/coffee-pancakes.jpg",
    imageAlt: "Warm drink served with dessert at LUMA Café",
    items: [
      {
        name: "Peached Iced Tea",
        description: "A fruit-forward iced tea made for sunlit catch-ups.",
        price: 169,
        popular: true,
      },
      {
        name: "Lemon Iced Tea",
        description: "Citrus-led, crisp and quietly refreshing.",
        price: 169,
      },
    ],
  },
  {
    id: "mocktails",
    label: "Mocktails",
    kicker: "A little theatre, no alcohol",
    description: "House signatures designed for the table, not just the glass.",
    image: "/images/luma/menu/coffee-pancakes.jpg",
    imageAlt: "Bright café table spread at LUMA Café",
    items: [
      {
        name: "Cucumber Cuba",
        description: "Cool, cucumber-led and effortlessly fresh.",
        price: 189,
        popular: true,
      },
      {
        name: "Passionfruit Martini",
        description: "Tropical, tart and distinctly celebratory.",
        price: 189,
      },
      {
        name: "Green Breeze",
        description: "A bright, herbaceous house refresher.",
        price: 189,
      },
      {
        name: "The Jungle Sip",
        description: "A playful, fruit-forward LUMA signature.",
        price: 189,
      },
    ],
  },
  {
    id: "pizza",
    label: "Pizza",
    kicker: "Thin, crisp & cheesy",
    description: "Handheld happiness with a proper golden edge.",
    image: "/images/luma/menu/pizza.jpg",
    imageAlt: "Vegetable pizza with olives and peppers on a wooden board",
    items: [
      {
        name: "Original Margherita",
        description: "Thin crust, tomato, mozzarella and a classic finish.",
        price: 199,
      },
      {
        name: "Veggie Garden Pizza",
        description: "A colourful garden of peppers, olives and cheese.",
        price: 229,
        popular: true,
        image: "/images/luma/menu/pizza.jpg",
        alt: "Vegetable pizza with peppers and olives",
      },
      {
        name: "Smoky Tandoori Paneer Pizza",
        description: "Tandoori paneer, onions and a smoky, molten top.",
        price: 279,
        image: "/images/luma/menu/paneer-pizza-pasta.jpg",
        alt: "Paneer-topped pizza on a wooden serving board",
      },
      {
        name: "Smoky Chicken Pizza",
        description: "Tandoori chicken, onions and peppers under mozzarella.",
        price: 299,
      },
    ],
  },
  {
    id: "pasta",
    label: "Pasta",
    kicker: "Pasta studio",
    description: "Choose your sauce. Let the table do the rest.",
    image: "/images/luma/menu/pasta.jpg",
    imageAlt: "Saucy pasta topped with olives and cherry tomatoes",
    items: [
      {
        name: "Creamy Alfredo",
        description: "A rich white sauce with your choice of toppings.",
        price: { from: 199, to: 229 },
        popular: true,
      },
      {
        name: "Classic Arrabbiata",
        description: "Tomato, garlic, chilli and a confident kick.",
        price: { from: 199, to: 229 },
      },
      {
        name: "Mixed Sauce",
        description: "A smooth blend of white and red sauce, made to linger.",
        price: { from: 199, to: 229 },
        image: "/images/luma/menu/pasta.jpg",
        alt: "Mixed-sauce pasta with olives and herbs",
      },
      {
        name: "Creamy Pesto",
        description: "A herby, velvety sauce with a fresh aromatic finish.",
        price: { from: 199, to: 229 },
      },
    ],
  },
  {
    id: "sandwiches",
    label: "Sandwiches",
    kicker: "Stacked & stuffed",
    description: "Crisp bread, plenty of filling and proper café comfort.",
    image: "/images/luma/menu/coloured-sliders.jpg",
    imageAlt: "Colourful mini burgers arranged on a wooden platter",
    items: [
      {
        name: "Paneer Fire Crunch Sandwich",
        description: "Spiced paneer, tangy sauces and a satisfying crunch.",
        price: 229,
        popular: true,
      },
      {
        name: "Smoky Mint Paneer Sandwich",
        description: "Tandoori paneer, mint chutney, onions and peppers.",
        price: 249,
      },
      {
        name: "Double Decker Chicken Burger",
        description: "Two layers of grilled chicken with melty cheese and slaw.",
        price: 229,
        image: "/images/luma/menu/coloured-sliders.jpg",
        alt: "Three colourful burgers served with potato wedges",
      },
      {
        name: "Signature Crispy Chicken Burger",
        description: "Crispy chicken, creamy slaw and a smoky island dressing.",
        price: 199,
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    kicker: "Sweet finish",
    description: "For the people who always leave room for one more bite.",
    image: "/images/luma/menu/coffee-pancakes.jpg",
    imageAlt: "Chocolate-drizzled pancakes served beside coffee",
    items: [
      {
        name: "Waffle",
        description: "Choose Nutella, white chocolate or dark chocolate.",
        price: 189,
      },
      {
        name: "Pancakes",
        description: "Fluffy stacks with Nutella, chocolate or maple.",
        price: 199,
        popular: true,
        image: "/images/luma/menu/coffee-pancakes.jpg",
        alt: "Chocolate pancakes with a scoop of ice cream",
      },
      {
        name: "Brownie Sizzler",
        description: "A warm chocolate finish with a little drama at the table.",
        price: 179,
      },
      {
        name: "Oreo Crumble Shake",
        description: "A thick, biscuit-studded shake for a slower ending.",
        price: 199,
      },
    ],
  },
  {
    id: "signature-specials",
    label: "Signature specials",
    kicker: "Sizzle & serve",
    description: "The plates that arrive with a little more presence.",
    image: "/images/luma/menu/paneer-plates.jpg",
    imageAlt: "Paneer plates with sauces and rice served at LUMA Café",
    items: [
      {
        name: "Harissa Paneer Sizzler",
        description: "Cheese-stuffed paneer, harissa sauce, Mexican rice and fries.",
        price: 359,
        popular: true,
      },
      {
        name: "Butter Paneer Steak",
        description: "Tandoori paneer, makhani sauce and creamy peri-peri rice.",
        price: 299,
        image: "/images/luma/menu/paneer-plates.jpg",
        alt: "Paneer plate with a creamy sauce and vegetables",
      },
      {
        name: "Peri Peri Chicken Steak",
        description: "Grilled chicken, fiery peri-peri sauce and creamy mash.",
        price: 299,
      },
      {
        name: "Pepper Garlic Chicken Sizzler",
        description: "Chicken breast, pepper-garlic sauce, rice, veg and fries.",
        price: 359,
      },
    ],
  },
];

export const featuredMenuItems = [
  {
    name: "Smoky Tandoori Paneer Pizza",
    label: "An easy crowd favourite",
    price: 279,
    image: "/images/luma/menu/paneer-pizza-pasta.jpg",
    alt: "Paneer pizza with a creamy melted cheese topping",
  },
  {
    name: "Mixed Sauce Pasta",
    label: "The creamy, bright middle ground",
    price: 199,
    image: "/images/luma/menu/pasta.jpg",
    alt: "Pasta in a pink mixed sauce with olives",
  },
  {
    name: "Cappuccino & Pancakes",
    label: "A table made for an unhurried afternoon",
    price: 179,
    image: "/images/luma/menu/coffee-pancakes.jpg",
    alt: "Coffee and chocolate pancakes at LUMA Café",
  },
] as const;

export function formatPrice(price: MenuItem["price"] | number) {
  if (typeof price === "number") return `₹${price}`;
  return `₹${price.from}–₹${price.to}`;
}
