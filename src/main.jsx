import { RouterProvider, createHashRouter } from "react-router"
import { createRoot } from 'react-dom/client'

import { Home, loader as homeLoader } from "./pages/home/Home"

import { Catalog, loader as catalogLoader } from "./components/catalog/Catalog"
import { Cart } from "./components/cart/Cart"
import { ProductPage, loader as productPageLoader } from "./components/productPage/ProductPage"
import { Favorites } from "./components/favorites/Favorites"
import { Auth } from "./components/auth/Auth"

import "./index.css"

const router = createHashRouter([
    {
        path: "/",
        element: <Home />,
        loader: homeLoader,
        children: [
            { index: true, element: <Catalog />, loader: catalogLoader },
            { path: "product/:id", element: <ProductPage />, loader: productPageLoader},
            { path: "cart", element: <Cart /> },
            { path: "favorites", element: <Favorites /> }
        ]
    },
    {
        path: "/login",
        element: <Auth />
    }
])

createRoot(document.getElementById("root")).render(
    <RouterProvider router={router} />
)