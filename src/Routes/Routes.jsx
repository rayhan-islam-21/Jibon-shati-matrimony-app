import { createBrowserRouter } from "react-router";
import MainLayouts from "./../Layouts/MainLayouts/MainLayouts";
import AuthLayout from "./../Layouts/AuthLayouts/AuthLayout";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";
import DashboardLayout from "./../Layouts/DashboardLayout/DashboardLayout";
import AboutUs from "./../Pages/AboutUs/AboutUs";
import ContactUs from "../Pages/ContactUS/ContactUs";
import Biodatas from "../Pages/Biodatas/Biodatas";
import EditBiodataForm from "./../Dashboard/User/EditBiodataForm";
import ViewBiodata from "../Dashboard/User/ViewBiodata";
import FavouritesBio from "./../Dashboard/User/FavouritesBio";
import MyContactRequest from "../Dashboard/User/MyContactRequest";
import PrivateRoutes from "../Pages/Private/PrivateRoutes";
import ManageUsers from "../Dashboard/Admin/ManageUsers";
import AdminRoute from "../Dashboard/Admin/AdminRoutes";
import AdminDashboard from "../Dashboard/Admin/AdminDashboard";
import BiodataDetails from "../Dashboard/User/DetailsBiodata";
import CheckOutPage from "../Dashboard/User/CheckOutPage";
import Payment from "../Dashboard/User/Payment/Payment";
import ApprovedContactRequest from "./../Dashboard/Admin/ApprovedContactRequest";
import ApprovedPremium from "./../Dashboard/Admin/ApprovedPremium";
import WelcomeAdmin from "../Dashboard/Admin/WelcomeAdmin";
import WelcomeUser from "../Dashboard/User/WelcomeUser";
import GotMarried from "../Dashboard/User/GotMarried";
import SuccessStory from "../Dashboard/Admin/SuccessStory";
import { HomeIcon } from "lucide-react";
import Home from './../Pages/Home/Home';

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayouts,
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
        path: "/about",
        Component: AboutUs,
      },
      {
        path: "/contactus",
        Component: ContactUs,
      },
      {
        path: "/biodatas",
        Component: Biodatas,
      },
      {
        path: "/biodata/:id",
        element: (
          <PrivateRoutes>
            <BiodataDetails></BiodataDetails>
          </PrivateRoutes>
        ),
      },
      {
        path: "/checkout/:id",
        Component: Payment,
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoutes>
        <DashboardLayout></DashboardLayout>
      </PrivateRoutes>
    ),
    children: [
        {
        index: true, // ✅ default route when path is /admin-dashboard
        element: (
         <PrivateRoutes>
          <WelcomeUser></WelcomeUser>
         </PrivateRoutes>
        ),
      },
      {
        path: "edit-biodata",
        Component: EditBiodataForm,
      },
      {
        path: "view-biodata",
        Component: ViewBiodata,
      },
      {
        path: "favourite-biodata",
        Component: FavouritesBio,
      },
      {
        path: "my-contact-request",
        Component: MyContactRequest,
      },
      {
        path: "got-married",
        Component: GotMarried,
      },
    ],
  },
  {
    path: "/admin-dashboard",
    element: (
      <AdminRoute>
        <DashboardLayout></DashboardLayout>
      </AdminRoute>
    ),
    children: [
      {
        index: true, // ✅ default route when path is /admin-dashboard
        element: (
          <AdminRoute>
            <WelcomeAdmin /> {/* or <AdminDashboard /> */}
          </AdminRoute>
        ),
      },
      {
        path: "manage-users",
        element: (
          <AdminRoute>
            <ManageUsers></ManageUsers>
          </AdminRoute>
        ),
      },
      {
        path: "admindashboard",
        element: (
          <AdminRoute>
            <AdminDashboard></AdminDashboard>
          </AdminRoute>
        ),
      },
      {
        path:"success-story",
        element :<AdminRoute>
          <SuccessStory></SuccessStory>
        </AdminRoute>
      },
      {
        path: "aprove-contact-request",
        element: (
          <AdminRoute>
            <ApprovedContactRequest></ApprovedContactRequest>
          </AdminRoute>
        ),
      },
      {
        path: "approve-premium",
        element: (
          <AdminRoute>
            <ApprovedPremium></ApprovedPremium>
          </AdminRoute>
        ),
      },
    ],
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
