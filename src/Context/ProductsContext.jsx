
import axios from "axios";
import { useState, useCallback, useMemo } from "react";
import { productsContext } from "./ProductsContext.js";

const API = "https://ecommerce.routemisr.com/api/v1";

export function ProductsContextProvider({ children }) {
    const [categories, setCategories] = useState(null);

    // Get All Products
    const getAllProducts = useCallback(async (fields = "") => {
        try {
            return await axios.get(`${API}/products?${fields}`);
        } catch (error) {
            return error;
        }
    }, []);

    // Get Product Details
    const getProductDeatails = useCallback(async (id) => {
        try {
            return await axios.get(`${API}/products/${id}`);
        } catch (error) {
            return error;
        }
    }, []);

    // Get Products In Custom List
    const getProductsInCustemList = useCallback(async (id, listName) => {
        try {
            return await axios.get(
                `${API}/products?${listName}=${id}`
            );
        } catch (error) {
            return error;
        }
    }, []);

    // Get All Categories
    const getAllCategories = useCallback(async () => {
        try {
            return await axios.get(`${API}/categories?limit=100`);
        } catch (error) {
            return error;
        }
    }, []);

    // Get Category Details
    const getCategoryDeatails = useCallback(async (id) => {
        try {
            return await axios.get(`${API}/categories/${id}`);
        } catch (error) {
            return error;
        }
    }, []);

    // Get Subcategories For Category
    const getSubcatrgoriesForCategory = useCallback(async (id) => {
        try {
            return await axios.get(
                `${API}/categories/${id}/subcategories`
            );
        } catch (error) {
            return error;
        }
    }, []);

    // Get All Brands
    const getAllBrands = useCallback(async () => {
        try {
            return await axios.get(`${API}/brands/`);
        } catch (error) {
            return error;
        }
    }, []);

    // Get Brand Details
    const getBrandDeatails = useCallback(async (id) => {
        try {
            return await axios.get(`${API}/brands/${id}`);
        } catch (error) {
            return error;
        }
    }, []);

    const value = useMemo(() => ({
        categories,
        setCategories,
        getAllProducts,
        getProductDeatails,
        getProductsInCustemList,
        getAllCategories,
        getCategoryDeatails,
        getSubcatrgoriesForCategory,
        getAllBrands,
        getBrandDeatails,
    }), [
        categories,
        getAllProducts,
        getProductDeatails,
        getProductsInCustemList,
        getAllCategories,
        getCategoryDeatails,
        getSubcatrgoriesForCategory,
        getAllBrands,
        getBrandDeatails,
    ]);

    return (
        <productsContext.Provider value={value}>
            {children}
        </productsContext.Provider>
    );
}
