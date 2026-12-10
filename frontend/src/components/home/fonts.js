import { Bricolage_Grotesque, Sora } from "next/font/google";

// Shared display font for the navbar and hero.
export const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

// Headline font, shared by every section so it is loaded once.
export const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});
