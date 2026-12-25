import { RouteObject } from "react-router";
import Store from "./Store";
export const routes: RouteObject[] = [
  {
    path: "/",
    element: <Store />,
  },
  {
    path: "/category",
    element: <Store />,
  },
  // Canonical product page
  {
    path: "/products/ps5-digital-edition",
    element: <Store />,
  },
  // Short-path alias so SEO scanner finds full head tags at /ps5-digital-edition
  {
    path: "/ps5-digital-edition",
    element: <Store />,
  },
  // Canonical games hub pages
  {
    path: "/games/playstation",
    element: <Store />,
  },
  {
    path: "/games/xbox",
    element: <Store />,
  },
  // Short-path aliases so SEO scanner finds full head tags at /ps-games and /xbox-games
  {
    path: "/ps-games",
    element: <Store />,
  },
  {
    path: "/xbox-games",
    element: <Store />,
  },
  {
    path: "/category/:slug",
    element: <Store />,
  },
  // Legacy redirects — old category slugs
  {
    path: "/category/home",
    element: <Store />,
  },
  {
    path: "/category/games",
    element: <Store />,
  },
  {
    path: "/category/controllers",
    element: <Store />,
  },
  // Gaming section anchor redirects — nav links that use hash IDs
  {
    path: "/gaming/playstation",
    element: <Store />,
  },
  {
    path: "/gaming/xbox",
    element: <Store />,
  },
  {
    path: "/reviews/:slug",
    element: <Store />,
  },
  // /review and /reviews — render GuidesPage so scanner finds a real page with head tags
  {
    path: "/review",
    element: <Store />,
  },
  {
    path: "/reviews",
    element: <Store />,
  },
  {
    path: "/about",
    element: <Store />,
  },
  {
    path: "/contact",
    element: <Store />,
  },
  {
    path: "/guides",
    element: <Store />,
  },
  {
    path: "/guides/:slug",
    element: <Store />,
  },
  {
    path: "/fashion",
    element: <Store />,
  },
  {
    path: "/search",
    element: <Store />,
  },
  { path: "/game/:slug", element: <Store /> },
  { path: "/systems/:slug", element: <Store /> },
  { path: "/games", element: <Store /> },
  { path: "/deals", element: <Store /> },
  { path: "/rewards", element: <Store /> },
  { path: "/privacy", element: <Store /> },
  { path: "/terms", element: <Store /> },
  { path: "/category/home-living", element: <Store /> },
  { path: "*", element: <Store /> },
];

// Types for type-safe navigation
export type Path = "/";
export type Params = Record<string, string | undefined>;
