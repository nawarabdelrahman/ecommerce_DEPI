import { useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import { productsContext } from "../../Context/ProductsContext.js";
import Loader from "../Loader/Loader.jsx";
import CategoryProducts from "../CategoryProducts/CategoryProducts.jsx";

export default function Categories() {
    const { getCategoryDeatails } = useContext(productsContext);

    const [isLoading, setIsLoading] = useState(true);
    const [category, setCategory] = useState(null);

    const params = useParams();

    useEffect(() => {
        let isMounted = true;

        async function getcategory() {
            try {
                setIsLoading(true);

                const res = await getCategoryDeatails(params.id);

                if (isMounted && res?.data != null) {
                    setCategory(res.data.data);
                }
            } catch (error) {
                console.error("Error fetching category:", error);

                if (isMounted) {
                    setCategory(null);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        getcategory();

        return () => {
            isMounted = false;
        };
    }, [params.id, getCategoryDeatails]);

    if (isLoading) {
        return <Loader />;
    }

    return (
        <>
            <Helmet>
                <title>{category?.name || "Category"}</title>
            </Helmet>

            <div className="row d-flex justify-content-evenly mt-4">
                <div className="col-11 col-md-3 mt-2 card">
                    <img
                        className="w-100 pt-2"
                        src={category?.image}
                        alt={category?.name || "Category"}
                    />

                    <h1 className="ms-2 text-center">
                        {category?.name}
                    </h1>
                </div>

                {category && <CategoryProducts categoryId={params.id} />}
            </div>
        </>
    );
}
