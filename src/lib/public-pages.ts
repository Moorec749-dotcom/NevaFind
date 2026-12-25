import shop from "../shop.json";
import games from "../games.json";
import systems from "../systems.json";
export const origin = "https://nevafind.onrender.com";
export const alternate: Record<string, string> = {
  "/ps5-digital-edition": "/products/ps5-digital-edition",
  "/category/home": "/category",
  "/category/home-living": "/category",
  "/games/playstation": "/category/ps-games",
  "/ps-games": "/category/ps-games",
  "/games/xbox": "/category/xbox-games",
  "/xbox-games": "/category/xbox-games",
  "/category/games": "/category/ps-games",
  "/category/controllers": "/category/ps-controllers",
  "/review": "/guides",
  "/reviews": "/guides",
};
export const publicPages = [
  "/",
  "/category",
  "/products/ps5-digital-edition",
  "/gaming/playstation",
  "/gaming/xbox",
  "/about",
  "/contact",
  "/guides",
  "/games",
  "/deals",
  "/rewards",
  "/privacy",
  "/terms",
  ...shop.items.map((i) => "/category/" + i.slug),
  ...shop.guides.map((i) => "/guides/" + i.slug),
  ...games.map(([id]) => "/game/" + id),
  ...systems.map(([id]) => "/systems/" + id),
];
export const secondary = [
  "/search",
  "/fashion",
  ...shop.reviews.map((i) => "/reviews/" + i.slug),
];
export const knownPages = new Set([
  ...publicPages,
  ...secondary,
  ...Object.keys(alternate),
]);
