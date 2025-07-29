// src/pages/Login.jsx
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router"; // corrected import
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import useAuth from "../../Hooks/useAuth";
import toast, { Toaster } from "react-hot-toast";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecret from "../../Hooks/useAxiosSecret";

const Login = () => {
  const { user, signInWithEmail, signUpwithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const axiosSecure = useAxiosSecret();

  // Where to redirect after login
  const from = location.state?.from?.pathname || "/";
  const notify = () => toast.success("Logged in Successfully");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    signInWithEmail(data.email, data.password)
      .then(async (result) => {
        notify();
        const loggedUser = result.user;

        try {
          const res = await axiosSecure.get(`/users/role/${loggedUser?.email}`);
          const role = res.data.role;

          setTimeout(() => {
            if (role === "admin") {
              navigate("/admin-dashboard");
            } else {
              navigate(from);
            }
          }, 1000);
        } catch (error) {
          console.error("Failed to fetch user role", error);
          toast.error("Something went wrong");
        }
      })
      .catch(() => toast.error("Invalid Password or email"));
  };

  const [viewPass, setViewPass] = useState(false);
  const [type, setType] = useState("password");

  const handleViewPass = () => {
    setViewPass(!viewPass);
    setType("password");
  };
  const handleHidePass = () => {
    setViewPass(!viewPass);
    setType("text");
  };

  const handleGoogleLogin = () => {
    signUpwithGoogle()
      .then(async (result) => {
        notify();
        const loggedUser = result.user;
        try {
          const res = await axiosSecure.get(`/users/role/${loggedUser?.email}`);
          const role = res.data.role;
          setTimeout(() => {
            if (role === "admin") {
              navigate("/admin-dashboard");
            } else {
              navigate(from);
            }
          }, 1000);
        } catch (error) {
          console.error("Failed to fetch user role", error);
          toast.error("Something went wrong");
        }
      })
      .catch(() => toast.error("Invalid Password or email"));
  };

  return (
    <div className="flex justify-center w-96 items-center min-h-screen">
      <Toaster></Toaster>
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-lg">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Welcome Back
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              placeholder="Enter your email"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="relative">
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>

            <input
              type={type}
              {...register("password", {
                required: "Password is required",
              })}
              placeholder="Enter your password"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            {viewPass ? (
              <FaEye
                onClick={handleViewPass}
                className="absolute top-9 right-4"
              />
            ) : (
              <FaEyeSlash
                onClick={handleHidePass}
                className="absolute top-9 right-4"
              />
            )}

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input
                type="checkbox"
                {...register("remember")}
                className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
              />
              <span className="ml-2 text-sm text-gray-600">Remember me</span>
            </label>
            <Link to="#" className="text-sm text-purple-600 hover:underline">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition duration-200"
          >
            Log In
          </button>
        </form>

        {/* Google Login Button */}
        <button
          onClick={handleGoogleLogin}
          className="mt-6 flex items-center justify-center w-full border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition duration-200"
          type="button"
          aria-label="Login with Google"
        >
          <FcGoogle className="text-red-600 mr-3 text-xl" />
          <span className="text-gray-700 font-medium">Login with Google</span>
        </button>

        <p className="text-center text-sm text-gray-600 mt-4">
          Don’t have an account?{" "}
          <Link to="/auth/register" className="text-purple-600 hover:underline">
            Register now!
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
