
import { useContext, useEffect, useState, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import ResponsivePagination from "react-responsive-pagination";

import { productsContext } from "../../Context/ProductsContext.js";

import Loader from "../Loader/Loader.jsx";
import ProductCard from "../ProductCard/ProductCard.jsx";

import noProductsImg from "../../assets/NoProducts.svg";

export default function Products() {
    const { getAllProducts, categories } = useContext(productsContext);

    const navigate = useNavigate();

    const [productsData, setProductsData] = useState({
        query: null,
        products: [],
        totalPages: 1,
    });

    const [currentPage, setCurrentPage] = useState(1);
    const [filterOption, setFilterOption] = useState("");
    const [categoryOption, setCategoryOption] = useState("");

    const sortOptions = [
        { value: "", label: "Select option" },
        { value: "&sort=price", label: "Lowest Price" },
        { value: "&sort=-price", label: "Highest Price" },
        { value: "&sort=ratingsAverage", label: "Lowest Rating" },
        { value: "&sort=-ratingsAverage", label: "Highest Rating" },
        { value: "&sort=-sold", label: "Best Seller" },
    ];

    // Logout
    const getOut = useCallback(() => {
        localStorage.removeItem("userToken");
        navigate("/");
    }, [navigate]);

    // Current API Query
    const query = `page=${currentPage}&limit=24${filterOption}${categoryOption}`;

    const isLoading = productsData.query !== query;

    // Get Products
    useEffect(() => {
        let isMounted = true;

        async function getProducts() {
            try {
                const res = await getAllProducts(query);

                if (!isMounted) return;

                if (res?.data?.results > 0) {
                    const totalPages =
                        res.data.metadata?.numberOfPages || 1;

                    // Handle invalid page number
                    if (currentPage > totalPages) {
                        setCurrentPage(1);
                        return;
                    }

                    setProductsData({
                        query,
                        products: res.data.data || [],
                        totalPages,
                    });
                } else if (
                    res?.response?.data?.message ===
                        "Expired Token. please login again"
                ) {
                    getOut();
                } else {
                    setProductsData({
                        query,
                        products: [],
                        totalPages: 1,
                    });
                }
            } catch (error) {
                console.error("Error fetching products:", error);

                if (isMounted) {
                    setProductsData({
                        query,
                        products: [],
                        totalPages: 1,
                    });
                }
            }
        }

        getProducts();

        return () => {
            isMounted = false;
        };
    }, [query, currentPage, getAllProducts, getOut]);

    // Change Page
    function handlePageChange(page) {
        setCurrentPage(page);
    }

    // Change Sorting
    function handleSortSelection(e) {
        setFilterOption(e.target.value);
        setCurrentPage(1);
    }

    // Change Category
    function handleCategorySelection(e) {
        setCategoryOption(e.target.value);
        setCurrentPage(1);
    }

    // Reset Filters
    function resetAll() {
        setFilterOption("");
        setCategoryOption("");
        setCurrentPage(1);
    }

    if (isLoading) {
        return <Loader />;
    }

    return (
        <>
            <Helmet>
                <title>Products</title>
            </Helmet>

            <div className="row py-5">
                <div className="row d-flex">
                    <h2 className="col-md-4 fw-semibold">
                        <span
                            className="cursor-pointer"
                            onClick={resetAll}
                        >
                            All Products
                        </span>
                    </h2>

                    <div className="col-md-8">
                        <div className="row">
                            {/* Category Filter */}
                            <div className="col-md-6 d-flex align-items-center mb-2">
                                <h5 className="my-0 mx-2">
                                    Category
                                </h5>

                                <div className="dropdown">
                                    <select
                                        className="form-control"
                                        value={categoryOption}
                                        onChange={handleCategorySelection}
                                    >
                                        <option value="">
                                            All Categories
                                        </option>

                                        {categories?.map((category) => (
                                            <option
                                                key={category._id}
                                                value={`&category[in]=${category._id}`}
                                            >
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Sorting Filter */}
                            <div className="col-md-6 d-flex align-items-center mb-2">
                                <h5 className="my-0 mx-2">
                                    Sort by
                                </h5>

                                <div className="dropdown">
                                    <select
                                        className="form-control"
                                        value={filterOption}
                                        onChange={handleSortSelection}
                                    >
                                        {sortOptions.map((option) => (
                                            <option
                                                key={option.value || "default"}
                                                value={option.value}
                                            >
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Products */}
                {productsData.products.length > 0 ? (
                    productsData.products.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                        />
                    ))
                ) : (
                    <div className="d-flex justify-content-center pt-5 pb-2">
                        <img
                            className="w-50"
                            src={noProductsImg}
                            alt="No products found"
                        />
                    </div>
                )}

                {/* Pagination */}
                {productsData.totalPages > 1 && (
                    <ResponsivePagination
                        total={productsData.totalPages}
                        current={currentPage}
                        onPageChange={handlePageChange}
                        maxWidth=""
                        extraClassName="justify-content-center"
                    />
                )}
            </div>
        </>
    );
}
