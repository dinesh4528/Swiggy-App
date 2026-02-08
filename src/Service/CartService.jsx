// CartService.js  
import axios from "axios";  
const API_URL = "http://localhost:8080/api/cart";  

export const addToCart = async (foodId, token) => {  
  const resp = await axios.post(API_URL + "/add", { foodId }, {  
    headers: { Authorization: `Bearer ${token}` }  
  });  
  return resp.data;  
};  

export const removeFromCartService = async (foodId, token) => {  
  const resp = await axios.post(API_URL + "/remove", { foodId }, {  
    headers: { Authorization: `Bearer ${token}` }  
  });  
  return resp.data;  
};  

export const getCartData = async (token) => {  
  const resp = await axios.get(API_URL, {  
    headers: { Authorization: `Bearer ${token}` }  
  });  
  return resp.data.items;  
};  
