import {createBrowserRouter} from "react-router";
import Login from '../auth/Login.jsx'
import Product from "../component/product/Product.jsx";
import Products from "../component/product/Products.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Login />
    },
    {
        path:"/product",
        element: <Products />
    },
    {
        path:"/products/:id",
        element: <Product />
    }
])

export default router