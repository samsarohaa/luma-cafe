export type Review = {
  name: string;
  initials: string;
  rating: 5;
  quote: string;
  context: string;
};

export const reviews: Review[] = [
  {
    name: "Shrey Ralhan",
    initials: "SR",
    rating: 5,
    quote:
      "A lovely place to spend time with friends—and a genuinely good cup of coffee.",
    context: "Guest note · public dining review",
  },
  {
    name: "Subway Select City",
    initials: "SS",
    rating: 5,
    quote:
      "An easy place to hang out with friends and family, with a thoughtful little finishing touch.",
    context: "Guest note · public dining review",
  },
  {
    name: "Akshit",
    initials: "AK",
    rating: 5,
    quote:
      "A good experience with food quality and an ambience worth returning to.",
    context: "Guest note · public dining review",
  },
] as const;
