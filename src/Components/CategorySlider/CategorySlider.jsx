
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Slider from "../../utils/slick.js";

import Loader from "../Loader/Loader.jsx";
import { productsContext } from "../../Context/ProductsContext.js";

export default function CategorySlider() {

    const {
        getAllCategories,
        categories,
        setCategories,
    } = useContext(productsContext);

    const [isLoading, setIsLoading] = useState(categories === null);
    const navigate = useNavigate();

    useEffect(() => {
        let isMounted = true;

        async function getCategories() {
            try {
                const res = await getAllCategories();

                if (!isMounted) return;

                if (res?.data?.results > 0) {
                    setCategories(res.data.data);
                } else if (
                    res?.response?.data?.message ===
                    "Expired Token. please login again"
                ) {
                    localStorage.removeItem("userToken");
                    navigate("/");
                } else {
                    setCategories([]);
                }
            } catch (error) {
                console.error("Error fetching categories:", error);

                if (isMounted) {
                    setCategories([]);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        if (categories === null) {
            getCategories();
        }

        return () => {
            isMounted = false;
        };
    }, [categories, getAllCategories, setCategories, navigate]);

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 7,
        slidesToScroll: 5,
        arrows: true,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 6,
                    slidesToScroll: 5,
                },
            },
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 5,
                    slidesToScroll: 4,
                },
            },
            {
                breakpoint: 900,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 3,
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 2,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    dots: false,
                },
            },
        ],
    };

    if (isLoading) {
        return <Loader />;
    }

    if (typeof Slider !== "function") {
        return <p>React Slick import error. Check Console.</p>;
    }

    return (
        <Slider {...settings} className="mt-5">
            {categories?.map((category) => (
                <Link
                    key={category._id}
                    to={`/categories/${category._id}`}
                    className="category-slider"
                >
                    <img
                        height={200}
                        className="w-100 category-img-slide"
                        src={category.image}
                        alt={category.name}
                    />

                    <h2 className="h6 pt-2 text-center">
                        {category.name}
                    </h2>
                </Link>
            ))}
        </Slider>
    );
}
