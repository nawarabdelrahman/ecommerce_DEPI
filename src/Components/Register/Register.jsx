import { useContext, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import { authenticationContext } from "../../Context/AuthenticationContext.js";
import  "./Registermodule.css";

export default function Register() {
    const { registerApi } = useContext(authenticationContext);

    const [isLoading, setIsLoading] = useState(false);
    const [messageError, setMessageError] = useState("");

    const navigate = useNavigate();

    // Handle Register
    async function handleRegister(values) {
        setIsLoading(true);
        setMessageError("");

        try {
            const res = await registerApi(values);

            if (res?.data?.message === "success") {
                localStorage.setItem("userToken", res.data.token);
                navigate("/login");
            } else {
                const errors = res?.response?.data?.errors;

                if (errors) {
                    setMessageError(`${errors.param} : ${errors.msg}`);
                } else {
                    setMessageError(
                        res?.response?.data?.message || "Registration Failed"
                    );
                }
            }
        } catch (error) {
            console.error("Register error:", error);

            setMessageError(
                "Something went wrong. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    }

    // Validation Schema
    const validation = Yup.object({
        name: Yup.string()
            .required("Name is required")
            .min(3, "Name minimum length is 3")
            .max(15, "Name maximum length is 15"),

        email: Yup.string()
            .required("Email is required")
            .email("Email is invalid"),

        password: Yup.string()
            .required("Password is required")
            .matches(
                /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
                "Password must have capital letters, small letters, numbers, and minimum 8 characters"
            ),

        rePassword: Yup.string()
            .required("RePassword is required")
            .oneOf(
                [Yup.ref("password")],
                "Password and RePassword don't match"
            ),

        phone: Yup.string()
            .required("Phone is required")
            .matches(
                /^01[0125][0-9]{8}$/,
                "Phone must be a valid number"
            ),
    });

    // Formik
    const formik = useFormik({
        initialValues: {
            name: "",
            phone: "",
            email: "",
            password: "",
            rePassword: "",
        },
        validationSchema: validation,
        onSubmit: handleRegister,
    });

    return (
        <>
            <Helmet>
                <title>Register</title>
            </Helmet>

            <div className="register-page py-5">
                <div className="register-card">

                    {/* Header */}
                    <div className="text-center mb-4">

                        <div className="register-icon">
                            <i className="fas fa-user-plus"></i>
                        </div>

                        <h2 className="register-title">
                            Create Account
                        </h2>

                        <p className="register-subtitle">
                            Join us and start your journey
                        </p>
                    </div>

                    {/* Error Message */}
                    {messageError && (
                        <div className="alert alert-danger rounded-3">
                            <i className="fas fa-exclamation-circle me-2"></i>
                            {messageError}
                        </div>
                    )}

                    <form onSubmit={formik.handleSubmit}>

                        {/* Name */}
                        <div className="mb-3">
                            <label
                                htmlFor="name"
                                className="register-label"
                            >
                                Full Name
                            </label>

                            <div className="register-input-wrapper">
                                <i className="fas fa-user register-input-icon"></i>

                                <input
                                    className={`form-control register-input ${
                                        formik.errors.name &&
                                        formik.touched.name
                                            ? "is-invalid"
                                            : ""
                                    }`}
                                    onBlur={formik.handleBlur}
                                    onChange={formik.handleChange}
                                    value={formik.values.name}
                                    type="text"
                                    name="name"
                                    id="name"
                                    placeholder="Enter your name"
                                />
                            </div>

                            {formik.errors.name &&
                                formik.touched.name && (
                                    <div className="text-danger small mt-1">
                                        {formik.errors.name}
                                    </div>
                                )}
                        </div>

                        {/* Email */}
                        <div className="mb-3">
                            <label
                                htmlFor="email"
                                className="register-label"
                            >
                                Email Address
                            </label>

                            <div className="register-input-wrapper">
                                <i className="fas fa-envelope register-input-icon"></i>

                                <input
                                    className={`form-control register-input ${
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
                                className="register-label"
                            >
                                Password
                            </label>

                            <div className="register-input-wrapper">
                                <i className="fas fa-lock register-input-icon"></i>

                                <input
                                    className={`form-control register-input ${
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

                        {/* Confirm Password */}
                        <div className="mb-3">
                            <label
                                htmlFor="rePassword"
                                className="register-label"
                            >
                                Confirm Password
                            </label>

                            <div className="register-input-wrapper">
                                <i className="fas fa-lock register-input-icon"></i>

                                <input
                                    className={`form-control register-input ${
                                        formik.errors.rePassword &&
                                        formik.touched.rePassword
                                            ? "is-invalid"
                                            : ""
                                    }`}
                                    onBlur={formik.handleBlur}
                                    onChange={formik.handleChange}
                                    value={formik.values.rePassword}
                                    type="password"
                                    name="rePassword"
                                    id="rePassword"
                                    placeholder="Confirm your password"
                                />
                            </div>

                            {formik.errors.rePassword &&
                                formik.touched.rePassword && (
                                    <div className="text-danger small mt-1">
                                        {formik.errors.rePassword}
                                    </div>
                                )}
                        </div>

                        {/* Phone */}
                        <div className="mb-4">
                            <label
                                htmlFor="phone"
                                className="register-label"
                            >
                                Phone Number
                            </label>

                            <div className="register-input-wrapper">
                                <i className="fas fa-phone register-input-icon"></i>

                                <input
                                    className={`form-control register-input ${
                                        formik.errors.phone &&
                                        formik.touched.phone
                                            ? "is-invalid"
                                            : ""
                                    }`}
                                    onBlur={formik.handleBlur}
                                    onChange={formik.handleChange}
                                    value={formik.values.phone}
                                    type="tel"
                                    name="phone"
                                    id="phone"
                                    placeholder="01xxxxxxxxx"
                                />
                            </div>

                            {formik.errors.phone &&
                                formik.touched.phone && (
                                    <div className="text-danger small mt-1">
                                        {formik.errors.phone}
                                    </div>
                                )}
                        </div>

                        {/* Submit */}
                        <button
                            disabled={
                                isLoading ||
                                !(formik.isValid && formik.dirty)
                            }
                            type="submit"
                            className="btn register-btn w-100"
                        >
                            {isLoading ? (
                                <>
                                    <i className="fas fa-spinner fa-spin me-2"></i>
                                    Please wait...
                                </>
                            ) : (
                                <>
                                    Create Account
                                    <i className="fas fa-user-plus ms-2"></i>
                                </>
                            )}
                        </button>

                    </form>

                    {/* Footer */}
                    <div className="register-footer text-center mt-4">
                        <p>
                            <i className="fas fa-shield-alt me-2"></i>
                            Your information is secure
                        </p>
                    </div>

                </div>
            </div>
        </>
    );
}