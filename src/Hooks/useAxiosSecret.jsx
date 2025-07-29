import axios from "axios";
import { useEffect } from "react";
import useAuth from "./useAuth";

const axiosSecret = axios.create({
  baseURL: "https://server-side-five-liard.vercel.app",
  withCredentials: true,
});

const useAxiosSecret = () => {
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;

    const token = user?.stsTokenManager?.accessToken;

    // Add interceptor and keep its id to eject later
    const interceptor = axiosSecret.interceptors.request.use(
      (config) => {
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Cleanup function: eject interceptor when component unmounts or user changes
    return () => {
      axiosSecret.interceptors.request.eject(interceptor);
    };
  }, [user]);

  return axiosSecret;
};

export default useAxiosSecret;
