
import axios from "axios";
import { useState } from "react";
import { authenticationContext } from "./AuthenticationContext.js";

export function AuthenticationContextProvider(props) {
    const [email, setEmail] = useState("");

    const headers = {
        token: localStorage.getItem("userToken"),
    };

    // Login API
    async function loginApi(values) {
        try {
            return await axios.post(
                "https://ecommerce.routemisr.com/api/v1/auth/signin",
                values,
                { headers }
            );
        } catch (error) {
            return error;
        }
    }

    // Register API
    async function registerApi(values) {
        try {
            return await axios.post(
                "https://ecommerce.routemisr.com/api/v1/auth/signup",
                values,
                { headers }
            );
        } catch (error) {
            return error;
        }
    }

    // Forget Password API
    async function forgetPasswordApi(values) {
        try {
            return await axios.post(
                "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
                values,
                { headers }
            );
        } catch (error) {
            return error;
        }
    }

    // Verify Reset Code API
    async function verifyResetCodeApi(values) {
        try {
            return await axios.post(
                "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
                values,
                { headers }
            );
        } catch (error) {
            return error;
        }
    }

    // Reset Password API
    async function resetPasswordApi(values) {
        try {
            return await axios.put(
                "https://ecommerce.routemisr.com/api/v1/auth/resetPassword",
                values,
                { headers }
            );
        } catch (error) {
            return error;
        }
    }

    return (
        <authenticationContext.Provider
            value={{
                email,
                setEmail,
                loginApi,
                registerApi,
                forgetPasswordApi,
                verifyResetCodeApi,
                resetPasswordApi,
            }}
        >
            {props.children}
        </authenticationContext.Provider>
    );
}
