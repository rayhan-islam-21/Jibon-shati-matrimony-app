import React from 'react';
import { Outlet, useLocation } from 'react-router';
import Login from './../../Pages/Login/Login';
import Navbar from './../../Components/Navbar';
import Banner from '../../Components/Banner';

const MainLayouts = () => {

    const location = useLocation();

    return (
        <>
           <header>
            <Navbar></Navbar>
         {
            location.pathname === "/" &&    <Banner></Banner>
         }
           </header>
           <main className='mt-16'>
               <Outlet/>
           </main>
        </>
    );
};

export default MainLayouts;