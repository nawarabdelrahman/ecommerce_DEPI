
import { useContext, useEffect, useState } from "react";
import { productsContext } from "../../Context/ProductsContext.js";
import Loader from "../Loader/Loader.jsx";
import ProductCard from "../ProductCard/ProductCard.jsx";

export default function BrandProducts({ brandId }) {
    const { getProductsInCustemList } = useContext(productsContext);

    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        async function getProducts() {
            try {
                setIsLoading(true);

                const res = await getProductsInCustemList(brandId, "brand");

                if (isMounted) {
                    if (res?.data?.results > 0) {
                        setProducts(res.data.data);
                    } else {
                        setProducts([]);
                    }
                }
            } catch (error) {
                console.error("Error fetching brand products:", error);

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
    }, [brandId, getProductsInCustemList]);

    if (isLoading) {
        return <Loader />;
    }

    return (
        <div className="row my-4">
            {products.map((product) => (
                <ProductCard key={product._id} product={product} />
            ))}
        </div>
    );
}
