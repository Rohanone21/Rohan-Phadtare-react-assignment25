import axios from "axios";

const API_URL = "https://localhost:7032/api/Products";

export const getProducts = async () => {
  return await axios.get(API_URL);
};
