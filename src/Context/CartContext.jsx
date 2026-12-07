import axios from "axios";
import { useState, useCallback, useMemo } from "react";
import { cartContext } from "./cartContext.js";

const API = "https://ecommerce.routemisr.com/api/v1";

// Get latest token whenever an API request is made
function getHeaders() {
  return {
    token: localStorage.getItem("userToken"),
  };
}
export function CartContextProvider({ children }) {
  // Cart States
  const [cartId, setCartId] = useState(null);
  const [numOfCartItems, setNumOfCartItems] = useState(0);

  // Add To Cart
  const addToCart = useCallback(async (productId) => {
    try {
      return await axios.post(
        `${API}/cart`,
        { productId },
        { headers: getHeaders() },
      );
    } catch (error) {
      return error;
    }
  }, []);

  // Get Logged User Cart
  const getLoggedUserCart = useCallback(async () => {
    try {
      return await axios.get(`${API}/cart`, {
        headers: getHeaders(),
      });
    } catch (error) {
      return error;
    }
  }, []);

  // Remove Item From Cart
  const removeItemFromCart = useCallback(async (productId) => {
    try {
      return await axios.delete(`${API}/cart/${productId}`, {
        headers: getHeaders(),
      });
    } catch (error) {
      return error;
    }
  }, []);

  // Update Product Count
  const updateProductCount = useCallback(async (productId, count) => {
    try {
      return await axios.put(
        `${API}/cart/${productId}`,
        { count },
        { headers: getHeaders() },
      );
    } catch (error) {
      return error;
    }
  }, []);

  // Online Payment
  const onlinePayment = useCallback(async (cartId, shippingAddress) => {
    const url = `${window.location.protocol}//${window.location.host}`;

    try {
      return await axios.post(
        `${API}/orders/checkout-session/${cartId}?url=${encodeURIComponent(url)}`,
        { shippingAddress },
        { headers: getHeaders() },
      );
    } catch (error) {
      return error;
    }
  }, []);

  // Cash Payment
  const cashPayment = useCallback(async (cartId, shippingAddress) => {
    try {
      return await axios.post(
        `${API}/orders/${cartId}`,
        { shippingAddress },
        { headers: getHeaders() },
      );
    } catch (error) {
      return error;
    }
  }, []);

  // Remove Cart
  const removeCart = useCallback(async () => {
    try {
      return await axios.delete(`${API}/cart`, {
        headers: getHeaders(),
      });
    } catch (error) {
      return error;
    }
  }, []);

  // Get Logged User Orders
  const getLoggedUserOrders = useCallback(async (userId) => {
    try {
      return await axios.get(`${API}/orders/user/${userId}`, {
        headers: getHeaders(),
      });
    } catch (error) {
      return error;
    }
  }, []);

  // Wishlist States
  const [numOfFavoriteItems, setNumOfFavoriteItems] = useState(0);
  const [wishListDetails, setWishListDetails] = useState([]);

  // Get Logged User Wishlist
  const getLoggedWishList = useCallback(async () => {
    try {
      return await axios.get(`${API}/wishlist`, {
        headers: getHeaders(),
      });
    } catch (error) {
      return error;
    }
  }, []);

  // Add To Wishlist
  const addToWishList = useCallback(async (productId) => {
    try {
      return await axios.post(
        `${API}/wishlist`,
        { productId },
        { headers: getHeaders() },
      );
    } catch (error) {
      return error;
    }
  }, []);

  // Remove Item From Wishlist
  const removeItemFromWishList = useCallback(async (productId) => {
    try {
      return await axios.delete(`${API}/wishlist/${productId}`, {
        headers: getHeaders(),
      });
    } catch (error) {
      return error;
    }
  }, []);

  // Provider Value
  const value = useMemo(
    () => ({
      cartId,
      setCartId,
      numOfCartItems,
      setNumOfCartItems,
      addToCart,
      getLoggedUserCart,
      removeItemFromCart,
      updateProductCount,
      onlinePayment,
      cashPayment,
      removeCart,
      getLoggedUserOrders,
      wishListDetails,
      setWishListDetails,
      numOfFavoriteItems,
      setNumOfFavoriteItems,
      getLoggedWishList,
      addToWishList,
      removeItemFromWishList,
    }),
    [
      cartId,
      numOfCartItems,
      numOfFavoriteItems,
      wishListDetails,
      addToCart,
      getLoggedUserCart,
      removeItemFromCart,
      updateProductCount,
      onlinePayment,
      cashPayment,
      removeCart,
      getLoggedUserOrders,
      getLoggedWishList,
      addToWishList,
      removeItemFromWishList,
    ],
  );

  return <cartContext.Provider value={value}>{children}</cartContext.Provider>;
}
