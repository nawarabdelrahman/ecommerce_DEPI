import { useContext, useEffect, useState } from "react";
import Loader from "../Loader/Loader.jsx";
import Slider from "../../utils/slick.js";
import { Link, useNavigate } from "react-router-dom";
import { productsContext } from "../../Context/ProductsContext.js";

export default function BrandSlider() {
    const { getAllBrands } = useContext(productsContext);

    const [brands, setBrands] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        let isMounted = true;

        async function getbrands() {
            try {
                setIsLoading(true);

                const res = await getAllBrands();

                if (!isMounted) return;

                if (res?.data?.results > 0) {
                    setBrands(res.data.data);
                } else {
                    setBrands([]);

                    if (
                        res?.response?.data?.message ===
                        "Expired Token. please login again"
                    ) {
                        localStorage.removeItem("userToken");
                        navigate("/");
                    }
                }
            } catch (error) {
                console.error("Error fetching brands:", error);

                if (isMounted) {
                    setBrands([]);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        getbrands();

        return () => {
            isMounted = false;
        };
    }, [getAllBrands, navigate]);

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 12,
        slidesToScroll: 8,
        arrows: true,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 10,
                    slidesToScroll: 8,
                },
            },
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 8,
                    slidesToScroll: 6,
                },
            },
            {
                breakpoint: 900,
                settings: {
                    slidesToShow: 6,
                    slidesToScroll: 4,
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 2,
                    dots: false,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    dots: false,
                },
            },
        ],
    };

    if (isLoading) {
        return <Loader />;
    }

    return (
        <Slider {...settings}   className="mt-5">
            {brands.map((brand) => (
                <Link
                    className="d-flex justify-content-center"
                    key={brand._id}
                    to={`/brands/${brand._id}`}
                >
                    <img
                        height={60}
                        className="w-75 slide-box"
                        src={brand.image}
                        alt={brand.name || "Brand"}
                    />
                </Link>
            ))}
        </Slider>
    );
}
