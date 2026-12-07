import { useContext, useEffect, useState } from "react";
import { productsContext } from "../../Context/ProductsContext.js";
import { useNavigate } from "react-router-dom";
import Loader from "../Loader/Loader.jsx";
import ProductCard from "../ProductCard/ProductCard.jsx";

export default function FeaturedProducts() {
    const { getAllProducts } = useContext(productsContext);

    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        let isMounted = true;

        async function getProducts() {
            try {
                const res = await getAllProducts("limit=18");

                if (!isMounted) return;

                if (res?.data?.results > 0) {
                    setProducts(res.data.data);
                } else if (
                    res?.response?.data?.message ===
                    "Expired Token. please login again"
                ) {
                    localStorage.removeItem("userToken");
                    navigate("/");
                } else {
                    setProducts([]);
                }
            } catch (error) {
                console.error("Error fetching featured products:", error);

                if (isMounted) {
                    setProducts([]);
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
    }, [getAllProducts, navigate]);

    if (isLoading) {
        return <Loader />;
    }

    return (
        <div className="row">
            {products.map((product) => (
                <ProductCard
                    key={product._id}
                    product={product}
                />
            ))}
        </div>
    );
}
