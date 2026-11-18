import axios from "axios";
import Cookies from "js-cookie";

const ApiURI = process.env.NEXT_PUBLIC_API_URI;
const Email = process.env.NEXT_PUBLIC_EMAIL_URI;
const Password = process.env.NEXT_PUBLIC_PASSWORD_URI;

const CustomFetch = axios.create({
  baseURL: ApiURI + "/api",
});

CustomFetch.interceptors.request.use((config) => {
  const token = Cookies.get("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default CustomFetch;
