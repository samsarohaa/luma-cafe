export type GalleryImage = {
  src: string;
  alt: string;
  title: string;
  note: string;
  className: string;
  priority?: boolean;
};

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/luma/gallery/lounge.jpg",
    alt: "Woven dining chairs, greenery and lounge seating inside LUMA Café",
    title: "The green room",
    note: "Woven details, low seating and room to stay awhile.",
    className: "md:col-span-2 md:row-span-2",
    priority: true,
  },
  {
    src: "/images/luma/gallery/glowing-wall.jpg",
    alt: "Warm orange illuminated wall and floral seating at LUMA Café",
    title: "Afterglow",
    note: "A luminous corner for your evening plans.",
    className: "md:row-span-2",
  },
  {
    src: "/images/luma/gallery/blue-stools.jpg",
    alt: "Blue bar stools and botanical art inside LUMA Café",
    title: "Blue hour",
    note: "A bright perch for quick coffee or a long work session.",
    className: "",
  },
  {
    src: "/images/luma/gallery/storefront.jpg",
    alt: "LUMA Café & Co. illuminated storefront at night",
    title: "LUMA after dark",
    note: "The sign that starts an evening out.",
    className: "",
  },
  {
    src: "/images/luma/menu/pizza.jpg",
    alt: "Vegetable pizza with olives and peppers served at LUMA Café",
    title: "Made for the middle",
    note: "The kind of table people gather around.",
    className: "md:col-span-2",
  },
  {
    src: "/images/luma/menu/latte.jpg",
    alt: "Two latte-art coffee cups at LUMA Café",
    title: "The daily ritual",
    note: "A soft start or a considered pause.",
    className: "",
  },
  {
    src: "/images/luma/menu/pasta.jpg",
    alt: "Pasta topped with olives and cherry tomatoes at LUMA Café",
    title: "Pasta, close up",
    note: "Sauce, shine and a perfectly easy dinner.",
    className: "",
  },
  {
    src: "/images/luma/gallery/lounge-framed.jpg",
    alt: "Lounge seating reflected in a LUMA Café framed interior photograph",
    title: "A room within a room",
    note: "Textured walls, tables for two, and quiet conversation.",
    className: "md:col-span-2",
  },
];
