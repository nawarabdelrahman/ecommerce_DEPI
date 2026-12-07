
import { useContext, useEffect, useState } from "react";
import { productsContext } from "../../Context/ProductsContext.js";
import Loader from "../Loader/Loader.jsx";
import ProductCard from "../ProductCard/ProductCard.jsx";
import { useNavigate } from "react-router-dom";
import ResponsivePagination from "react-responsive-pagination";

export default function CategoryProducts({ categoryId }) {
    const { getProductsInCustemList } = useContext(productsContext);

    const [products, setProducts] = useState([]);
    const [showSubcategory] = useState(true);
    const [isLoading, setIsLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const navigate = useNavigate();

    useEffect(() => {
        let isMounted = true;

        async function getProducts() {
            try {
                setIsLoading(true);

                const res = await getProductsInCustemList(
                    categoryId,
                    "category"
                );

                if (!isMounted) return;

                if (res?.data?.results > 0) {
                    setProducts(res.data.data);
                    setTotalPages(res.data.metadata?.numberOfPages || 1);
                } else {
                    if (
                        res?.response?.data?.message ===
                        "Expired Token. please login again"
                    ) {
                        localStorage.removeItem("userToken");
                        navigate("/");
                    } else {
                        setProducts([]);
                        setTotalPages(1);
                    }
                }
            } catch (error) {
                console.error("Error fetching category products:", error);

                if (isMounted) {
                    setProducts([]);
                    setTotalPages(1);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        getProducts();

        return () => {
            isMounted = false;
        };
    }, [categoryId, getProductsInCustemList, navigate]);

    function handlePageChange(page) {
        setCurrentPage(page);
    }

    const displayedPage = Math.min(currentPage, totalPages);

    if (isLoading) {
        return <Loader />;
    }

    return (
        <>
            <div className="row my-4">
                {products.map((product) => (
                    <ProductCard
                        key={product._id}
                        product={product}
                        showSubcategory={showSubcategory}
                    />
                ))}
            </div>

            {totalPages > 1 && (
                <ResponsivePagination
                    total={totalPages}
                    current={displayedPage}
                    onPageChange={handlePageChange}
                    maxWidth=""
                    extraClassName="justify-content-center"
                />
            )}
        </>
    );
}
