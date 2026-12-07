import { useContext, useState } from "react";
import { useFormik } from "formik";
import { cartContext } from "../../Context/cartContext.js";
import * as Yup from "yup";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Checkout() {
    const { onlinePayment, cashPayment, cartId } = useContext(cartContext);

    const [isLoading, setIsLoading] = useState(false);
    const [selectButton, setSelectButton] = useState("");

    const navigate = useNavigate();

    function getOut() {
        localStorage.removeItem("userToken");
        navigate("/");
    }

    function checkResponseError(res) {
        const message = res?.response?.data?.message;

        if (
            message === "Expired Token. please login again" ||
            message === "You are not logged in. Please login to get access"
        ) {
            getOut();
            return true;
        }

        return false;
    }

    async function handleCashSubmit(values) {
        setIsLoading(true);

        try {
            const res = await cashPayment(cartId, values);

            if (res?.data?.status === "success") {
                toast.success("Successfully Order");
                navigate("/allorders");
            } else if (!checkResponseError(res)) {
                toast.error("Failed Order");
            }
        } catch (error) {
            console.error("Cash payment error:", error);
            toast.error("Failed Order");
        } finally {
            setIsLoading(false);
        }
    }

    async function handleOnlineSubmit(values) {
        setIsLoading(true);

        try {
            const res = await onlinePayment(cartId, values);

            if (res?.data?.status === "success") {
                const paymentUrl = res?.data?.session?.url;

                if (paymentUrl) {
                    window.location.href = paymentUrl;
                } else {
                    toast.error("Payment link not found");
                }
            } else if (!checkResponseError(res)) {
                toast.error("Failed Order");
            }
        } catch (error) {
            console.error("Online payment error:", error);
            toast.error("Failed Order");
        } finally {
            setIsLoading(false);
        }
    }

    const validation = Yup.object({
        details: Yup.string()
            .required("Address is required")
            .min(3, "Minimum letters is 3")
            .max(100, "Maximum letters is 100"),

        city: Yup.string()
            .required("City is required")
            .min(2, "Minimum letters is 2")
            .max(10, "Maximum letters is 10"),

        phone: Yup.string()
            .required("Phone is required")
            .matches(/^01[0125][0-9]{8}$/, "Phone must be a valid number"),
    });

    const formik = useFormik({
        initialValues: {
            details: "",
            city: "",
            phone: "",
        },

        validationSchema: validation,

        onSubmit: (values) => {
            if (selectButton === "Cash") {
                handleCashSubmit(values);
            } else if (selectButton === "Visa") {
                handleOnlineSubmit(values);
            } else {
                toast.error("Please select a payment method");
            }
        },
    });

    return (
        <>
            <Helmet>
                <title>Checkout Details</title>
            </Helmet>

            <div className="row py-5">
                <div className="col-md-8 mx-auto">
                    <form onSubmit={formik.handleSubmit}>
                        <label htmlFor="details">Address:</label>

                        <input
                            type="text"
                            className="form-control mb-3"
                            name="details"
                            id="details"
                            value={formik.values.details}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />

                        {formik.errors.details && formik.touched.details && (
                            <div className="alert alert-danger">
                                {formik.errors.details}
                            </div>
                        )}

                        <label htmlFor="phone">Phone:</label>

                        <input
                            type="text"
                            className="form-control mb-3"
                            name="phone"
                            id="phone"
                            value={formik.values.phone}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />

                        {formik.errors.phone && formik.touched.phone && (
                            <div className="alert alert-danger">
                                {formik.errors.phone}
                            </div>
                        )}

                        <label htmlFor="city">City:</label>

                        <input
                            type="text"
                            className="form-control mb-3"
                            name="city"
                            id="city"
                            value={formik.values.city}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />

                        {formik.errors.city && formik.touched.city && (
                            <div className="alert alert-danger">
                                {formik.errors.city}
                            </div>
                        )}

                        <button
                            disabled={
                                isLoading ||
                                !(formik.isValid && formik.dirty)
                            }
                            className="btn bg-main text-white mt-1"
                            style={{ width: "49%", marginLeft: "1%" }}
                            onClick={() => setSelectButton("Cash")}
                            type="submit"
                        >
                            {isLoading && selectButton === "Cash" ? (
                                <i className="fas fa-spinner fa-spin"></i>
                            ) : (
                                <>
                                    <i className="fa-solid fa-money-bills fa-lg pe-2"></i>
                                    Pay Cash
                                </>
                            )}
                        </button>

                        <button
                            disabled={
                                isLoading ||
                                !(formik.isValid && formik.dirty)
                            }
                            className="btn bg-main text-white mt-1"
                            style={{ width: "49%", marginLeft: "1%" }}
                            onClick={() => setSelectButton("Visa")}
                            type="submit"
                        >
                            {isLoading && selectButton === "Visa" ? (
                                <i className="fas fa-spinner fa-spin"></i>
                            ) : (
                                <>
                                    <i className="fa-brands fa-cc-visa fa-lg pe-2"></i>
                                    Pay Visa
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}
