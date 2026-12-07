
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Slider from "../../utils/slick.js";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet-async";

import { cartContext } from "../../Context/cartContext.js";
import { productsContext } from "../../Context/ProductsContext.js";

import Loader from "../Loader/Loader.jsx";
import NotFound from "../NotFound/NotFound.jsx";

export default function ProductDetails() {
    const { getProductDeatails } = useContext(productsContext);

    const {
        addToCart,
        getLoggedWishList,
        addToWishList,
        removeItemFromWishList,
        setNumOfFavoriteItems,
        wishListDetails,
        setWishListDetails,
    } = useContext(cartContext);

    const [productState, setProductState] = useState({
        id: null,
        product: null,
        loading: true,
    });

    const params = useParams();
    const navigate = useNavigate();

    const productDetails =
        productState.id === params.id ? productState.product : null;

    const isLoading =
        productState.id !== params.id || productState.loading;

    // Check if product is in wishlist
    const isFavorite =
        wishListDetails?.some(
            (item) => item?._id === params.id
        ) ?? false;

    // Logout
    function getOut() {
        localStorage.removeItem("userToken");
        navigate("/");
    }

    // Get Product Details
    useEffect(() => {
        let isMounted = true;

        async function getDetails() {
            try {
                const res = await getProductDeatails(params.id);

                if (!isMounted) return;

                const product = res?.data?.data;

                setProductState({
                    id: params.id,
                    product: product?._id ? product : null,
                    loading: false,
                });
            } catch (error) {
                console.error("Error fetching product details:", error);

                if (isMounted) {
                    setProductState({
                        id: params.id,
                        product: null,
                        loading: false,
                    });
                }
            }
        }

        getDetails();

        return () => {
            isMounted = false;
        };
    }, [params.id, getProductDeatails]);

    // Add Product To Cart
    async function addProductToCart(productId) {
        try {
            const res = await addToCart(productId);

            if (res?.data?.status === "success") {
                toast.success(res.data.message);
            } else if (
                res?.response?.data?.message ===
                "Expired Token. please login again"
            ) {
                getOut();
            } else {
                toast.error("Failed to add Product");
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

    // Slider Settings
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
    };

    if (isLoading) {
        return <Loader />;
    }

    return (
        <>
            <Helmet>
                <title>
                    {productDetails?.title || "Product Details"}
                </title>
            </Helmet>

            <div className="row justify-content-center align-items-center py-5">
                {productDetails === null ? (
                    <NotFound />
                ) : (
                    <>
                        <div className="col-md-4 mb-5">
                            <Slider {...settings}>
                                {productDetails.images?.map((img, index) => (
                                    <img
                                        key={index}
                                        className="w-100"
                                        src={img}
                                        alt={`${productDetails.title} ${index + 1}`}
                                    />
                                ))}
                            </Slider>
                        </div>

                        <div className="col-md-8">
                            <h3>{productDetails.title}</h3>

                            <p className="text-muted p-2">
                                {productDetails.description}
                            </p>

                            <div className="d-flex justify-content-between align-items-center">
                                <span className="text-muted fs-4">
                                    {productDetails.price} EGP
                                </span>

                                <span className="d-flex align-items-center">
                                    <i className="fas fa-star rating-color fs-4 pe-2"></i>
                                    {productDetails.ratingsAverage}
                                </span>
                            </div>

                            <div className="row mt-3 px-3">
                                <button
                                    onClick={() =>
                                        addProductToCart(productDetails._id)
                                    }
                                    className="col-10 col-md-11 btn bg-main text-white px-0 position-relative"
                                    type="button"
                                >
                                    <i className="fa-solid fa-cart-plus fa-xl ms-3 position-absolute start-0 top-50 bottom-50"></i>
                                    Add to Cart
                                </button>

                                <div className="col-2 col-md-1 d-flex justify-content-center px-0">
                                    <button
                                        onClick={() =>
                                            isFavorite
                                                ? deleteProductFromWishList(productDetails._id)
                                                : addProductToWishList(productDetails._id)
                                        }
                                        className="btn text-white w-100 p-0"
                                        type="button"
                                        aria-label={
                                            isFavorite
                                                ? "Remove from wishlist"
                                                : "Add to wishlist"
                                        }
                                    >
                                        <i
                                            className="fa-solid fa-heart fa-2xl heart"
                                            style={{
                                                color: isFavorite
                                                    ? "#dc3545"
                                                    : "#bdbdbd",
                                            }}
                                        ></i>
                                    </button>
                                </div>
                            </div>

                            <div className="text-muted mt-4">
                                <h6 className="mb-3">
                                    Category:
                                    <Link
                                        className="ps-2"
                                        to={`/categories/${productDetails.category?._id}`}
                                    >
                                        {productDetails.category?.name}
                                    </Link>
                                </h6>

                                <h6 className="mb-3">
                                    Brand:
                                    <Link
                                        className="ps-2"
                                        to={`/brands/${productDetails.brand?._id}`}
                                    >
                                        {productDetails.brand?.name}
                                    </Link>
                                </h6>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}
