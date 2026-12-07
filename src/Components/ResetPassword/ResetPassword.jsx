
import { useContext, useState } from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import { Helmet } from "react-helmet-async";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import { authenticationContext } from "../../Context/AuthenticationContext.js";

export default function ResetPassword() {
    const { resetPasswordApi, email } = useContext(authenticationContext);

    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    // Handle Reset Password
    async function handleResetPassword(values) {
        setIsLoading(true);

        try {
            const res = await resetPasswordApi(values);

            if (res?.data?.token) {
                toast.success("Password reset successfully");
                navigate("/login");
            } else {
                toast.error(
                    res?.response?.data?.message || "Failed Operation"
                );
            }
        } catch (error) {
            console.error("Reset password error:", error);

            toast.error(
                error?.response?.data?.message || "Something went wrong"
            );
        } finally {
            setIsLoading(false);
        }
    }

    // Validation Schema
    const validationMail = Yup.object({
        email: Yup.string()
            .required("Email is required")
            .email("Email is invalid"),

        newPassword: Yup.string()
            .required("Password is required")
            .matches(
                /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
                "Password must have capital letters, small letters, numbers, and minimum 8 characters"
            ),
    });

    // Formik
    const formik = useFormik({
        initialValues: {
            email: email || "",
            newPassword: "",
        },
        validationSchema: validationMail,
        onSubmit: handleResetPassword,
    });

    return (
        <>
            <Helmet>
                <title>Reset Password</title>
            </Helmet>

            <div className="w-75 mx-auto py-5 my-5">
                <h3 className="mb-4">Reset Password:</h3>

                <form onSubmit={formik.handleSubmit}>
                    {/* Email */}
                    <label htmlFor="email">Email</label>

                    <input
                        className="form-control mb-2"
                        onBlur={formik.handleBlur}
                        onChange={formik.handleChange}
                        value={formik.values.email}
                        type="email"
                        name="email"
                        id="email"
                    />

                    {formik.errors.email && formik.touched.email && (
                        <div className="alert alert-danger">
                            {formik.errors.email}
                        </div>
                    )}

                    {/* New Password */}
                    <label htmlFor="newPassword">
                        New Password
                    </label>

                    <input
                        className="form-control mb-2"
                        onBlur={formik.handleBlur}
                        onChange={formik.handleChange}
                        value={formik.values.newPassword}
                        type="password"
                        name="newPassword"
                        id="newPassword"
                    />

                    {formik.errors.newPassword &&
                        formik.touched.newPassword && (
                            <div className="alert alert-danger">
                                {formik.errors.newPassword}
                            </div>
                        )}

                    {/* Submit Button */}
                    <button
                        disabled={
                            isLoading ||
                            !(formik.isValid && formik.dirty)
                        }
                        type="submit"
                        className="btn bg-main text-white mt-1"
                    >
                        {isLoading ? (
                            <i className="fas fa-spinner fa-spin"></i>
                        ) : (
                            "Confirm"
                        )}
                    </button>
                </form>
            </div>
        </>
    );
}
