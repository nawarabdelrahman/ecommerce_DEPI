import { Helmet } from "react-helmet-async";
import FeaturedProducts from "../FeaturedProducts/FeaturedProducts.jsx";
import CategorySlider from "../CategorySlider/CategorySlider.jsx";
import BrandSlider from "../BrandSlider/BrandSlider.jsx";

export default function Home() {
    return (
        <>
            <Helmet>
                <title>Fresh Cart</title>
            </Helmet>

            <div className="container pb-5">

                <div className="px-2 pt-1 pb-3">
                    <CategorySlider />
                </div>

                <FeaturedProducts />

                <div className="px-2 pb-4">
                    <BrandSlider />
                </div>
            </div>
        </>
    );
}
