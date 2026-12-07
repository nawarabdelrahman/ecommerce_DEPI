import { useContext, useEffect, useState, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";

import { cartContext } from "../../Context/cartContext.js";

import Loader from "../Loader/Loader.jsx";
import ProductCard from "../ProductCard/ProductCard.jsx";

import emptyWishList from "../../assets/WishList.svg";

export default function WishList() {
    const {
        getLoggedWishList,
        setNumOfFavoriteItems,
        setWishListDetails,
        wishListDetails,
    } = useContext(cartContext);

    const [isLoading, setIsLoading] = useState(true);

    const navigate = useNavigate();

    // Logout
    const getOut = useCallback(() => {
        localStorage.removeItem("userToken");
        navigate("/");
    }, [navigate]);

    // Get Wishlist
    useEffect(() => {
        let isMounted = true;

        async function getWishList() {
            try {
                const res = await getLoggedWishList();

                if (!isMounted) return;

                if (res?.data?.status === "success") {
                    setWishListDetails(res.data.data);
                    setNumOfFavoriteItems(res.data.count);
                } else if (
                    res?.response?.data?.message ===
                        "Expired Token. please login again" ||
                    res?.request?.statusText === "Unauthorized"
                ) {
                    getOut();
                } else {
                    setWishListDetails([]);
                    setNumOfFavoriteItems(0);
                }
            } catch (error) {
                console.error("Error fetching wishlist:", error);

                if (isMounted) {
                    setWishListDetails([]);
                    setNumOfFavoriteItems(0);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        getWishList();

        return () => {
            isMounted = false;
        };
    }, [
        getLoggedWishList,
        setWishListDetails,
        setNumOfFavoriteItems,
        getOut,
    ]);

    if (isLoading) {
        return <Loader />;
    }

    return (
        <>
            <Helmet>
                <title>Wish List</title>
            </Helmet>

            {wishListDetails?.length > 0 ? (
                <div className="row bg-main-light p-3 p-md-4 my-4 position-relative">
                    <h3>Wish List:</h3>

                    {wishListDetails.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                        />
                    ))}
                </div>
            ) : (
                <div className="row justify-content-center my-5">
                    <div className="col-md-8">
                        <img
                            className="w-100"
                            height={500}
                            src={emptyWishList}
                            alt="Your wishlist is empty"
                        />
                    </div>
                </div>
            )}
        </>
    );
}
