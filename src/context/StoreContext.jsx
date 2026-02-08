// StoreContext.jsx  
import React, { createContext, useEffect, useState, useMemo } from "react";  
import { fetchFoodList } from "../Service/Service";  
import { getCartData, addToCart, removeFromCartService } from "../Service/CartService";  

export const StoreContext = createContext(null);  

export const StoreContextProvider = (props) => {  
  const [foodList, setFoodList] = useState([]);  
  const [quantities, setQuantities] = useState(() => {  
    const saved = localStorage.getItem("quantities");  
    return saved ? JSON.parse(saved) : {};  
  });  
  const [token, setToken] = useState(() => {  
    return localStorage.getItem("token") || "";  
  });  

  const loadCartData = async (tok) => {  
    try {  
      const items = await getCartData(tok);  
      setQuantities(items || {});  
    } catch (err) {  
      console.error("Failed to load cart:", err);  
    }  
  };  

  const increaseQty = async (foodId) => {  
    if (!token) {  
      console.warn("No token to add to cart");  
      return;  
    }  
    try {  
      await addToCart(foodId, token);  
      await loadCartData(token);  
    } catch (error) {  
      console.error("Error in increaseQty:", error);  
    }  
  };  

  const decreaseQty = async (foodId) => {  
    if (!token) {  
      console.warn("No token to remove from cart");  
      return;  
    }  
    try {  
      await removeFromCartService(foodId, token);  
      await loadCartData(token);  
    } catch (error) {  
      console.error("Error in decreaseQty:", error);  
    }  
  };  

  // Persist quantities  
  useEffect(() => {  
    localStorage.setItem("quantities", JSON.stringify(quantities));  
  }, [quantities]);  

  // When token changes, reload cart  
  useEffect(() => {  
    if (token) {  
      loadCartData(token);  
    }  
  }, [token]);  

  // Load food list once  
  useEffect(() => {  
    async function init() {  
      const fl = await fetchFoodList();  
      setFoodList(fl);  
    }  
    init();  
  }, []);  

  const contextValue = useMemo(() => ({  
    foodList,  
    quantities,  
    increaseQty,  
    decreaseQty,  
    token,  
    setToken,  
    loadCartData,  
  }), [foodList, quantities, token]);  

  return (  
    <StoreContext.Provider value={contextValue}>  
      {props.children}  
    </StoreContext.Provider>  
  );  
};  
