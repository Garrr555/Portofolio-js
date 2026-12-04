import axios from "axios";
import Cookies from "js-cookie";

const ApiURI = process.env.NEXT_PUBLIC_API_URI;
const Email = process.env.NEXT_PUBLIC_EMAIL_URI;
const Password = process.env.NEXT_PUBLIC_PASSWORD_URI;

const CustomFetch = axios.create({
  baseURL: ApiURI + "/api",
});

let authPromise = null;

// Auto Login
const initializeAuth = async () => {
  const existingToken = Cookies.get("token");

  if (existingToken) return existingToken;

  if (authPromise) return authPromise;

  authPromise = (async () => {
    try {
      const response = await axios.post(`${ApiURI}/api/auth/login`, {
        email: Email,
        password: Password,
      });

      const token = response.data.token;

      if (!token) return null;

      Cookies.set("token", token, {
        expires: 7,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });

      return token;
    } catch (error) {
      console.error("Auto Login Failed:", error);
      return null;
    } finally {
      authPromise = null;
    }
  })();

  return authPromise;
};

// Request Interceptor
CustomFetch.interceptors.request.use(async (config) => {
  let token = Cookies.get("token");

  if (!token) {
    token = await initializeAuth();
  }

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default CustomFetch;
