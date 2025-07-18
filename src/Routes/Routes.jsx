import { createBrowserRouter } from "react-router";
import MainLayouts from "./../Layouts/MainLayouts/MainLayouts";
import Home from "../Pages/Home/Home";
import AuthLayout from "./../Layouts/AuthLayouts/AuthLayout";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";
import DashboardLayout from "./../Layouts/DashboardLayout/DashboardLayout";
import AboutUs from './../Pages/AboutUs/AboutUs';
import ContactUs from "../Pages/ContactUS/ContactUs";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayouts,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path:"/about",
        Component:AboutUs
      },
      {
        path:"/contactus",
        Component:ContactUs
      }
    ],
  },
  {
    path: "/dashboard",
    Component: DashboardLayout,
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },
]);

export default router;
