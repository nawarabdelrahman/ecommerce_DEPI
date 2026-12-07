
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { cartContext } from "../../Context/cartContext.js";

export default function ProductCard({ product, showSubcategory }) {
    const {
        addToCart,
        setNumOfCartItems,
        addToWishList,
        removeItemFromWishList,
        setNumOfFavoriteItems,
        wishListDetails,
        getLoggedWishList,
        setWishListDetails,
    } = useContext(cartContext);

    const navigate = useNavigate();

    // Check if product is in wishlist
    const isFavorite = wishListDetails?.some(
        (item) => item?._id === product?._id
    ) ?? false;

    function getOut() {
        localStorage.removeItem("userToken");
        navigate("/");
    }

    // Add Product To Cart
    async function addProductToCart(productId) {
        try {
            const res = await addToCart(productId);

            if (res?.data?.status === "success") {
                setNumOfCartItems(res.data.numOfCartItems);

                toast.success(res.data.message, {
                    duration: 2000,
                    position: "top-center",
                });
            } else if (
                res?.response?.data?.message ===
                "Expired Token. please login again"
            ) {
                getOut();
            } else {
                toast.error("Failed to add Product", {
                    duration: 2000,
                });
            }
        } catch (error) {
            console.error("Add to cart error:", error);
            toast.error("Failed to add Product");
        }
    }

    // Get Updated Wishlist
    async function getWishListInfo() {
        try {
            const res = await getLoggedWishList();

            if (res?.data?.status === "success") {
                setNumOfFavoriteItems(res.data.count);
                setWishListDetails(res.data.data);
            } else if (
                res?.response?.data?.message ===
                    "Expired Token. please login again" ||
                res?.request?.statusText === "Unauthorized"
            ) {
                getOut();
            } else {
                setNumOfFavoriteItems(0);
                setWishListDetails([]);
            }
        } catch (error) {
            console.error("Get wishlist error:", error);
            toast.error("Failed to update wishlist");
        }
    }

    // Remove Product From Wishlist
    async function deleteProductFromWishList(productId) {
        try {
            const res = await removeItemFromWishList(productId);

            if (res?.data?.status === "success") {
                toast.success("Item removed Successfully");
                await getWishListInfo();
            } else if (
                res?.response?.data?.message ===
                "Expired Token. please login again"
            ) {
                getOut();
            } else {
                toast.error("Failed to remove item");
            }
        } catch (error) {
            console.error("Remove wishlist item error:", error);
            toast.error("Failed to remove item");
        }
    }

    // Add Product To Wishlist
    async function addProductToWishList(productId) {
        try {
            const res = await addToWishList(productId);

            if (res?.data?.status === "success") {
                toast.success(res.data.message);
                await getWishListInfo();
            } else if (
                res?.response?.data?.message ===
                "Expired Token. please login again"
            ) {
                getOut();
            } else {
                toast.error("Failed to add item");
            }
        } catch (error) {
            console.error("Add wishlist item error:", error);
            toast.error("Failed to add item");
        }
    }

    return (
       <div className="col-12 col-md-6 col-lg-4 col-xl-3 my-3">
            <div className="product cursor-pointer px-2 pt-2 pb-3">
                <Link to={`/productdetails/${product._id}`}>
                    <img
                        className="w-100"
                        src={product.imageCover}
                        alt={product.title}
                    />
                </Link>

                <div className="d-flex justify-content-between align-items-center mb-2">
                    <div>
                        <div className="text-main fw-bold font-sm">
                            {showSubcategory
                                ? product.subcategory?.[0]?.name
                                : product.category?.name}
                        </div>

                        <h3 className="h6 fw-bolder">
                            {product.title?.split(" ").slice(0, 2).join(" ")}
                        </h3>
                    </div>

                    <i
                        className="d-block fa-solid fa-heart fa-lg pe-1 heart"
                        style={{
                            color: isFavorite ? "#dc3545" : "#bdbdbd",
                            cursor: "pointer",
                        }}
                        onClick={() =>
                            isFavorite
                                ? deleteProductFromWishList(product._id)
                                : addProductToWishList(product._id)
                        }
                    ></i>
                </div>

                <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">
                        {product.price} EGP
                    </span>

                    <span>
                        <i className="fas fa-star rating-color me-1"></i>
                        {product.ratingsAverage}
                    </span>
                </div>

                <button
                    onClick={() => addProductToCart(product._id)}
                    className="btn bg-main text-white w-100 px-0"
                    type="button"
                >
                    <i className="fa-solid fa-cart-plus fa-lg pe-2"></i>
                    Add to Cart
                </button>
            </div>
        </div>
    );
}
