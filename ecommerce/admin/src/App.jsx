
import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate
} from "react-router-dom";

import Layout from "./pages/Layout";
import DashBoard from "./pages/DashBoard";
import Analytics from "./pages/Analytics";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import CategoryForm from "./pages/CategoryForm";
import ProductForm from "./pages/ProductForm";
import ImageUpload from "./pages/ImageUpload";
import ProductDetails from "./pages/ViewProduct";
import ProtectRoute from "./components/ProtectRoute";
import Login from "./pages/Login";
import Users from "./pages/Users"

import { Toaster } from "sonner";

const router = createBrowserRouter([
  // Public Routes
  {
    path: "/login",
    element: <Login />
  },

  // Protected Admin Routes
  {
    element: <ProtectRoute />,
    children: [
      {
        path: "/admin",
        element: <Layout />,
        children: [
          {
            index: true,
            element: <DashBoard />
          },
          {
            path: "analytics",
            element: <Analytics />
          },
          {
            path: "products",
            element: <Products />
          },
          {
            path: "categories",
            element: <Categories />
          },
          {
            path: "category/add",
            element: <CategoryForm />
          },
          {
            path: "category/edit/:id",
            element: <CategoryForm />
          },
          {
            path: "product/add",
            element: <ProductForm />
          },
          {
            path: "product/edit/:id",
            element: <ProductForm />
          },
          {
            path: "product/upload-images/:id",
            element: <ImageUpload />
          },
          {
            path: "product/view/:id",
            element: <ProductDetails />
          },
          {
            path: "users",
            element: <Users />
          }
        ]
      }
    ]
  },

  // Fallback Route
  {
    path: "*",
    element: <Navigate to="/admin" replace />
  }
]);

export default function App() {
  return (
    <>
      <Toaster position="top-right" richColors />
      <RouterProvider router={router} />
    </>
  );
}
