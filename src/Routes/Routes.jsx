import { createBrowserRouter } from "react-router";
import MainLayouts from "./../Layouts/MainLayouts/MainLayouts";
import Home from "../Pages/Home/Home";
import AuthLayout from "./../Layouts/AuthLayouts/AuthLayout";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";
import DashboardLayout from "./../Layouts/DashboardLayout/DashboardLayout";
import AboutUs from './../Pages/AboutUs/AboutUs';
import ContactUs from "../Pages/ContactUS/ContactUs";
import Biodatas from "../Pages/Biodatas/Biodatas";
import EditBiodataForm from './../Dashboard/User/EditBiodataForm';
import ViewBiodata from "../Dashboard/User/ViewBiodata";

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
      },
      {
        path:"/biodatas",
        Component:Biodatas
      }
    ],
  },
  {
    path: "/dashboard",
    Component: DashboardLayout,
    children :[
      {
        path:"edit-biodata",
        Component:EditBiodataForm
      },
      {
        path:"view-biodata",
        Component:ViewBiodata
      }
    ]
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
