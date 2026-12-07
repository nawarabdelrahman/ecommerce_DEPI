
import { useContext, useEffect, useState, useCallback } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import toast from "react-hot-toast";

import Navbar from "../Navbar/Navbar.jsx";
import Footer from "../Footer/Footer.jsx";
import Loader from "../Loader/Loader.jsx";

import { cartContext } from "../../Context/cartContext.js";
import { productsContext } from "../../Context/ProductsContext.js";

import bgPattern from "../../assets/light-patten.svg";

export default function Layout({ userData, setUserData, saveUserDate }) {
    const {
        getLoggedUserCart,
        setNumOfCartItems,
        setCartId,
        getLoggedWishList,
        setNumOfFavoriteItems,
        setWishListDetails,
    } = useContext(cartContext);

    const {
        getAllCategories,
        categories,
        setCategories,
    } = useContext(productsContext);

    const navigate = useNavigate();

    const [cartIsLoading, setCartIsLoading] = useState(false);
    const [wishListtIsLoading, setWishListtIsLoading] = useState(false);
    const [categoriesIsLoading, setCategoriesIsLoading] = useState(
        categories === null
    );

    // Logout
    const logOut = useCallback((msg) => {
        localStorage.removeItem("userToken");
        setUserData(null);
        toast(msg, { duration: 1000 });
        navigate("/login");
    }, [setUserData, navigate]);

    // Check user authentication
    useEffect(() => {
        const token = localStorage.getItem("userToken");

        if (token !== null && userData === null) {
            saveUserDate();
        } else if (token === null && userData !== null) {
            logOut("Expired Token. please login again");
        }
    }, [userData, saveUserDate, logOut]);

    // Get Cart Information
    useEffect(() => {
        if (
            localStorage.getItem("userToken") === null ||
            userData === null
        ) {
            return;
        }

        let isMounted = true;

        async function getCartInfo() {
            setCartIsLoading(true);

            try {
                const res = await getLoggedUserCart();

                if (!isMounted) return;

                if (res?.data?.status === "success") {
                    setNumOfCartItems(res.data.numOfCartItems);
                    setCartId(res.data.data?._id);
                } else if (
                    res?.response?.data?.message === "Expired Token. please login again" ||
                    res?.request?.statusText === "Unauthorized"
                ) {
                    logOut("Expired Token. please login again");
                } else {
                    setNumOfCartItems(0);
                    setCartId(null);
                }
            } catch (error) {
                console.error("Error fetching cart:", error);

                if (isMounted) {
                    setNumOfCartItems(0);
                    setCartId(null);
                }
            } finally {
                if (isMounted) {
                    setCartIsLoading(false);
                }
            }
        }

        getCartInfo();

        return () => {
            isMounted = false;
        };
    }, [
        userData,
        getLoggedUserCart,
        setNumOfCartItems,
        setCartId,
        logOut,
    ]);

    // Get Wishlist Information
    useEffect(() => {
        if (
            localStorage.getItem("userToken") === null ||
            userData === null
        ) {
            return;
        }

        let isMounted = true;

        async function getWishListInfo() {
            setWishListtIsLoading(true);

            try {
                const res = await getLoggedWishList();

                if (!isMounted) return;

                if (res?.data?.status === "success") {
                    setNumOfFavoriteItems(res.data.count);
                    setWishListDetails(res.data.data);
                } else if (
                    res?.response?.data?.message === "Expired Token. please login again" ||
                    res?.request?.statusText === "Unauthorized"
                ) {
                    logOut("Expired Token. please login again");
                } else {
                    setNumOfFavoriteItems(0);
                    setWishListDetails([]);
                }
            } catch (error) {
                console.error("Error fetching wishlist:", error);

                if (isMounted) {
                    setNumOfFavoriteItems(0);
                    setWishListDetails([]);
                }
            } finally {
                if (isMounted) {
                    setWishListtIsLoading(false);
                }
            }
        }

        getWishListInfo();

        return () => {
            isMounted = false;
        };
    }, [
        userData,
        getLoggedWishList,
        setNumOfFavoriteItems,
        setWishListDetails,
        logOut,
    ]);

    // Get Categories
    useEffect(() => {
        let isMounted = true;

        async function getCategories() {
            setCategoriesIsLoading(true);

            try {
                const res = await getAllCategories();

                if (!isMounted) return;

                if (res?.data?.results > 0) {
                    setCategories(res.data.data);
                } else if (
                    res?.response?.data?.message === "Expired Token. please login again" ||
                    res?.request?.statusText === "Unauthorized"
                ) {
                    logOut("Expired Token. please login again");
                } else {
                    setCategories([]);
                }
            } catch (error) {
                console.error("Error fetching categories:", error);

                if (isMounted) {
                    setCategories([]);
                }
            } finally {
                if (isMounted) {
                    setCategoriesIsLoading(false);
                }
            }
        }

        if (categories === null) {
            getCategories();
        } else {
            setCategoriesIsLoading(false);
        }

        return () => {
            isMounted = false;
        };
    }, [
        categories,
        getAllCategories,
        setCategories,
        logOut,
    ]);

    const isLoading =
        cartIsLoading ||
        wishListtIsLoading ||
        categoriesIsLoading;

    return (
        <div
            className="pt-5 bg-pattern-img"
            style={{ backgroundImage: `url(${bgPattern})` }}
        >
            <Navbar userData={userData} logOut={logOut} />

            <div className="container">
                {isLoading ? <Loader /> : <Outlet />}
            </div>

            <Footer />
        </div>
    );
}
