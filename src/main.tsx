import { StrictMode, lazy, Suspense } from "react";
import type { ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import "./index.css";
import Auth from "./components/pages/Auth";

const Layout = lazy(() => import("./components/pages/Layout"));
const Catalog = lazy(() => import("./components/pages/Catalog"));
const Product = lazy(() => import("./components/pages/Product"));
const Users = lazy(() => import("./components/pages/Users"));
const Info = lazy(() => import("./components/pages/Info"));
const Login = lazy(() => import("./components/pages/Login"));

function page(element: ReactNode) {
  return <Suspense fallback={<div className="p-6">Loading...</div>}>{element}</Suspense>;
}

const router = createBrowserRouter([
  {
    path: "/login",
    element: page(<Login />),
  },
  {
    element: (
      <Auth>
        {page(<Layout />)}
      </Auth>
    ),
    children: [
      { index: true, element: <Navigate to="/catalogs" replace /> },
      { path: "/catalogs", element: page(<Catalog />) },
      { path: "/products", element: page(<Product />) },
      { path: "/products/:id", element: page(<Info />) },
      { path: "/users", element: page(<Users />) },
      { path: "/Info", element: page(<Info />) },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
