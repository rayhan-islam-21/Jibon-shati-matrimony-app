import axios from "axios";
import React from "react";

const useAxiosSecret = () => {
  const axiosSecret = axios.create({
    baseURL: "http://localhost:4000/"
  });
  return axiosSecret;
};

export default useAxiosSecret;
