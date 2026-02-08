import axios from "axios";

const API_URL = "http://localhost:8080/api";

export const registerUser = async (data) => {
  try {
    const response = await axios.post(API_URL+"/user", data);
    return response;
  } catch (error) {
    console.log("Error while registering user", error);
    throw error;
  }
};

// LOGIN
export const login = async (data) => {
  try {
    const response = await axios.post(API_URL+"/login", data);
    return response;
  } catch (error) {
    console.log("Login Error:", error);
    throw error;
  }
};
