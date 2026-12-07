
import "./App.css";

import { useState, useCallback } from "react";
import { jwtDecode } from "jwt-decode";

import {
    RouterProvider,
    createBrowserRouter,
} from "react-router-dom";

import { Offline } from "react-detect-offline";
import { Toaster } from "react-hot-toast";

// Context Providers
import { CartContextProvider } from "./Context/CartContext.jsx";
import { ProductsContextProvider } from "./Context/ProductsContext.jsx";
import { AuthenticationContextProvider } from "./Context/AuthenticationContext.jsx";

// Layout
import Layout from "./Components/Layout/Layout.jsx";

// Pages
import Home from "./Components/Home/Home";
import Products from "./Components/Products/Products";
import Cart from "./Components/Cart/Cart";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import Categories from "./Components/Categories/Categories";
import NotFound from "./Components/NotFound/NotFound";
import Brands from "./Components/Brands/Brands";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute.jsx";
import ProductDetails from "./Components/ProductDetails/ProductDetails.jsx";
import Checkout from "./Components/Checkout/Checkout";
import ForgetPassword from "./Components/ForgetPassword/ForgetPassword";
import ResetPassword from "./Components/ResetPassword/ResetPassword";
import WishList from "./Components/WishList/WishList";
import AllOrders from "./Components/AllOrders/AllOrders";

function App() {
    const [userData, setUserData] = useState(null);

    // Save User Data
    const saveUserDate = useCallback(() => {
        const encodedToken = localStorage.getItem("userToken");

        if (!encodedToken) {
            setUserData(null);
            return;
        }

        try {
            const decodedToken = jwtDecode(encodedToken);
            setUserData(decodedToken);
        } catch (error) {
            console.error("Invalid Token:", error);
            localStorage.removeItem("userToken");
            setUserData(null);
        }
    }, []);

    // Router
    const router = createBrowserRouter([
        {
            path: "/",

            element: (
                <Layout
                    userData={userData}
                    setUserData={setUserData}
                    saveUserDate={saveUserDate}
                />
            ),

            children: [
                {
                    index: true,
                    element: (
                        <ProtectedRoute>
                            <Home />
                        </ProtectedRoute>
                    ),
                },

                {
                    path: "products",
                    element: (
                        <ProtectedRoute>
                            <Products />
                        </ProtectedRoute>
                    ),
                },

                {
                    path: "productdetails/:id",
                    element: (
                        <ProtectedRoute>
                            <ProductDetails />
                        </ProtectedRoute>
                    ),
                },

                {
                    path: "cart",
                    element: (
                        <ProtectedRoute>
                            <Cart />
                        </ProtectedRoute>
                    ),
                },

                {
                    path: "wishlist",
                    element: (
                        <ProtectedRoute>
                            <WishList />
                        </ProtectedRoute>
                    ),
                },

                {
                    path: "checkout",
                    element: (
                        <ProtectedRoute>
                            <Checkout />
                        </ProtectedRoute>
                    ),
                },

                {
                    path: "categories/:id",
                    element: (
                        <ProtectedRoute>
                            <Categories />
                        </ProtectedRoute>
                    ),
                },

                {
                    path: "brands/:id",
                    element: (
                        <ProtectedRoute>
                            <Brands />
                        </ProtectedRoute>
                    ),
                },

                {
                    path: "allorders",
                    element: (
                        <ProtectedRoute>
                            <AllOrders userData={userData} />
                        </ProtectedRoute>
                    ),
                },

                {
                    path: "login",
                    element: <Login saveUserDate={saveUserDate} />,
                },

                {
                    path: "register",
                    element: <Register />,
                },

                {
                    path: "forgetPassword",
                    element: <ForgetPassword />,
                },

                {
                    path: "resetPassword",
                    element: <ResetPassword />,
                },

                {
                    path: "*",
                    element: <NotFound />,
                },
            ],
        },
    ]);

    return (
        <>
            {/* Offline Message */}
            <Offline>
                <div className="offline">
                    You are offline
                    <i className="fa-solid fa-face-frown fa-xl ms-2"></i>
                </div>
            </Offline>

            {/* Toast Notifications */}
            <Toaster position="top-right" />

            {/* Context Providers */}
            <AuthenticationContextProvider>
                <ProductsContextProvider>
                    <CartContextProvider>
                        <RouterProvider router={router} />
                    </CartContextProvider>
                </ProductsContextProvider>
            </AuthenticationContextProvider>
        </>
    );
}

export default App;
