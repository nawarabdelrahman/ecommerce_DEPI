import { useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { productsContext } from "../../Context/ProductsContext.js";
import { useParams } from "react-router-dom";
import Loader from "../Loader/Loader.jsx";
import BrandProducts from "../BrandProducts/BrandProducts.jsx";

export default function Brands() {
    const { getBrandDeatails } = useContext(productsContext);

    const [isLoading, setIsLoading] = useState(true);
    const [brand, setBrand] = useState(null);

    const params = useParams();

    useEffect(() => {
        let isMounted = true;

        async function getbrand() {
            try {
                setIsLoading(true);

                const res = await getBrandDeatails(params.id);

                if (isMounted && res?.data != null) {
                    setBrand(res.data.data);
                }
            } catch (error) {
                console.error("Error fetching brand details:", error);

                if (isMounted) {
                    setBrand(null);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        getbrand();

        return () => {
            isMounted = false;
        };
    }, [params.id, getBrandDeatails]);

    if (isLoading) {
        return <Loader />;
    }

    return (
        <>
            <Helmet>
                <title>{brand?.name || "Brand"}</title>
            </Helmet>

            <div className="row d-flex justify-content-evenly mt-4">
                <div className="col-11 col-md-3 mt-2 card">
                    <img
                        className="w-100 pt-2"
                        src={brand?.image}
                        alt={brand?.name || "Brand"}
                    />

                    <h1 className="ms-2 text-center">
                        {brand?.name}
                    </h1>
                </div>

                {brand && <BrandProducts brandId={params.id} />}
            </div>
        </>
    );
}
