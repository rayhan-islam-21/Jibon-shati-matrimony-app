import axios from "axios";
import { useEffect } from "react";
import useAuth from "./useAuth";

const axiosSecret = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

const useAxiosSecret = () => {
  const { user } = useAuth();

  useEffect(() => {
    const token = user?.stsTokenManager?.accessToken;
    console.log(token)

    if (token) {
      axiosSecret.interceptors.request.use(
        (config) => {
          config.headers.Authorization = `Bearer ${token}`;
          return config;
        },
        (err) => Promise.reject(err)
      );
    }
  }, [user]);

  return axiosSecret;
};

export default useAxiosSecret;
