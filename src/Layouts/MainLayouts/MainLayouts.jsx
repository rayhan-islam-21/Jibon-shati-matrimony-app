import React from "react";
import { Outlet, useLocation } from "react-router";
import Login from "./../../Pages/Login/Login";
import Navbar from "./../../Components/Navbar";
import Banner from "../../Components/Banner";
import HowitWorks from "../../Components/HowitsWorks";
import Footer from "../../Components/Footer";
import PremiumProfiles from "../../Components/PremiumProfiles";
import SuccessCounterSection from "../../Components/SuccessCounterSection";
import SuccessStories from "../../Components/SuccessStories";
import { Helmet } from "react-helmet";

const MainLayouts = () => {
  const location = useLocation();

  return (
    <>
      <header>
        <Helmet>
           <title>Jibon Shati</title>
        </Helmet>
        <Navbar></Navbar>
        {location.pathname === "/" && <Banner></Banner>}
      </header>
      <main className="p-3  mx-auto bg-gradient-to-b from-purple-100 via-sky-200 to-purple-50 min-h-screen">
        <Outlet />
        {location.pathname === "/" &&  <PremiumProfiles></PremiumProfiles>}
        {location.pathname === "/" && <HowitWorks></HowitWorks>}
        {location.pathname === "/" && <SuccessCounterSection></SuccessCounterSection>}
        {location.pathname === "/" && <SuccessStories></SuccessStories>}
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </>
  );
};

export default MainLayouts;
