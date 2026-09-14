import { RouteObject, Navigate } from "react-router";
import { lazy } from 'react';
import HomePage from './pages/index';
import CategoryPage from './pages/category';
import ReviewPage from './pages/review';
import AboutPage from './pages/about';
import GuidesPage from './pages/guides';
import GuidePage from './pages/guide';
import FashionPage from './pages/fashion';
import PS5DigitalEditionPage from './pages/ps5-digital-edition';
import CategoriesPage from './pages/categories';
import PSGamesPage from './pages/ps-games';
import XboxGamesPage from './pages/xbox-games';
import ContactPage from './pages/contact';
// Eager import so renderToString doesn't hit a Suspense boundary on 404 routes
// and abort to client rendering. The prod 404 page is tiny; the dev-tools
// variant stays lazy because it pulls in dev-only code we don't want in
// production bundles.
import ProdNotFoundPage from './pages/_404';
const NotFoundPage = ProdNotFoundPage;
export const routes: RouteObject[] = [{
  path: '/',
  element: <HomePage />
}, {
  path: '/category',
  element: <CategoriesPage />
},
// Canonical product page
{
  path: '/products/ps5-digital-edition',
  element: <PS5DigitalEditionPage />
},
// Short-path alias so SEO scanner finds full head tags at /ps5-digital-edition
{
  path: '/ps5-digital-edition',
  element: <PS5DigitalEditionPage />
},
// Canonical games hub pages
{
  path: '/games/playstation',
  element: <PSGamesPage />
}, {
  path: '/games/xbox',
  element: <XboxGamesPage />
},
// Short-path aliases so SEO scanner finds full head tags at /ps-games and /xbox-games
{
  path: '/ps-games',
  element: <PSGamesPage />
}, {
  path: '/xbox-games',
  element: <XboxGamesPage />
}, {
  path: '/category/:slug',
  element: <CategoryPage />
},
// Legacy redirects — old category slugs
{
  path: '/category/home',
  element: <Navigate to="/category/home-living" replace />
}, {
  path: '/category/games',
  element: <Navigate to="/category/ps-games" replace />
}, {
  path: '/category/controllers',
  element: <Navigate to="/category/ps-controllers" replace />
},
// Gaming section anchor redirects — nav links that use hash IDs
{
  path: '/gaming/playstation',
  element: <Navigate to="/#playstation" replace />
}, {
  path: '/gaming/xbox',
  element: <Navigate to="/#xbox" replace />
}, {
  path: '/reviews/:slug',
  element: <ReviewPage />
},
// /review and /reviews — render GuidesPage so scanner finds a real page with head tags
{
  path: '/review',
  element: <GuidesPage />
}, {
  path: '/reviews',
  element: <GuidesPage />
}, {
  path: '/about',
  element: <AboutPage />
}, {
  path: '/contact',
  element: <ContactPage />
}, {
  path: '/guides',
  element: <GuidesPage />
}, {
  path: '/guides/:slug',
  element: <GuidePage />
}, {
  path: '/fashion',
  element: <FashionPage />
}, {
  path: '*',
  element: <NotFoundPage />
}];

// Types for type-safe navigation
export type Path = '/';
export type Params = Record<string, string | undefined>;
