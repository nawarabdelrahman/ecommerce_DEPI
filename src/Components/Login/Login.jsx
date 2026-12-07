import { useContext, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { authenticationContext } from "../../Context/AuthenticationContext.js";
import toast from "react-hot-toast";
import "./Loginmodule.css";

export default function Login({ saveUserDate }) {
    const { loginApi } = useContext(authenticationContext);

    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState(false);
    const [messageError, setMessageError] = useState("");

    async function handleLogin(values) {
        setIsLoading(true);
        setMessageError("");

        try {
            const res = await loginApi(values);

            if (res?.data?.message === "success") {
                localStorage.setItem("userToken", res.data.token);

                saveUserDate();

                toast.success("Welcome back!", {
                    duration: 1500,
                });

                navigate("/");
            } else {
                const errors = res?.response?.data?.errors;

                if (errors) {
                    setMessageError(
                        `${errors.param} : ${errors.msg}`
                    );
                } else {
                    setMessageError(
                        res?.response?.data?.message || "Login Failed"
                    );
                }
            }
        } catch (error) {
            console.error("Login error:", error);
            setMessageError(
                "Something went wrong. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    }

    const validation = Yup.object({
        email: Yup.string()
            .required("Email is required")
            .email("Email is invalid"),

        password: Yup.string()
            .required("Password is required")
            .matches(
                /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
                "Password must have capital letters, small letters, numbers, and minimum 8 characters"
            ),
    });

    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",
        },
        validationSchema: validation,
        onSubmit: handleLogin,
    });

    return (
        <>
            <Helmet>
                <title>Login</title>
            </Helmet>

            <div className="login-page py-5">
                <div className="login-card">

                    {/* Login Header */}
                    <div className="text-center mb-4">

                        <div className="login-icon">
                            <i className="fas fa-user-circle"></i>
                        </div>

                        <h2 className="login-title">
                            Welcome Back!
                        </h2>

                        <p className="login-subtitle">
                            Login to your account to continue
                        </p>
                    </div>

                    {/* Error Message */}
                    {messageError && (
                        <div className="alert alert-danger rounded-3">
                            <i className="fas fa-exclamation-circle me-2"></i>
                            {messageError}
                        </div>
                    )}

                    {/* Login Form */}
                    <form onSubmit={formik.handleSubmit}>

                        {/* Email */}
                        <div className="mb-3">

                            <label
                                htmlFor="email"
                                className="login-label"
                            >
                                Email Address
                            </label>

                            <div className="login-input-wrapper">
                                <i className="fas fa-envelope login-input-icon"></i>

                                <input
                                    className={`form-control login-input ${
                                        formik.errors.email &&
                                        formik.touched.email
                                            ? "is-invalid"
                                            : ""
                                    }`}
                                    onBlur={formik.handleBlur}
                                    onChange={formik.handleChange}
                                    value={formik.values.email}
                                    type="email"
                                    name="email"
                                    id="email"
                                    placeholder="Enter your email"
                                />
                            </div>

                            {formik.errors.email &&
                                formik.touched.email && (
                                    <div className="text-danger small mt-1">
                                        {formik.errors.email}
                                    </div>
                                )}
                        </div>

                        {/* Password */}
                        <div className="mb-3">

                            <label
                                htmlFor="password"
                                className="login-label"
                            >
                                Password
                            </label>

                            <div className="login-input-wrapper">
                                <i className="fas fa-lock login-input-icon"></i>

                                <input
                                    className={`form-control login-input ${
                                        formik.errors.password &&
                                        formik.touched.password
                                            ? "is-invalid"
                                            : ""
                                    }`}
                                    onBlur={formik.handleBlur}
                                    onChange={formik.handleChange}
                                    value={formik.values.password}
                                    type="password"
                                    name="password"
                                    id="password"
                                    placeholder="Enter your password"
                                />
                            </div>

                            {formik.errors.password &&
                                formik.touched.password && (
                                    <div className="text-danger small mt-1">
                                        {formik.errors.password}
                                    </div>
                                )}
                        </div>

                        {/* Forget Password */}
                        <div className="d-flex justify-content-end mb-4">
                            <Link
                                to="/forgetpassword"
                                className="login-forget-link"
                            >
                                Forgot Password?
                            </Link>
                        </div>

                        {/* Login Button */}
                        <button
                            disabled={
                                isLoading ||
                                !(formik.isValid && formik.dirty)
                            }
                            type="submit"
                            className="btn login-btn w-100"
                        >
                            {isLoading ? (
                                <>
                                    <i className="fas fa-spinner fa-spin me-2"></i>
                                    Please wait...
                                </>
                            ) : (
                                <>
                                    Login
                                    <i className="fas fa-arrow-right ms-2"></i>
                                </>
                            )}
                        </button>

                    </form>

                    {/* Footer */}
                    <div className="login-footer text-center mt-4">
                        <p>
                            Secure login to your account
                            <i className="fas fa-shield-alt ms-2"></i>
                        </p>
                    </div>

                </div>
            </div>
        </>
    );
}