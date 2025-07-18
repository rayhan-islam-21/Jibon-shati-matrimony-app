import React from 'react';
import { Outlet } from 'react-router';
import pic from '../../assets/login.jpg'

const AuthLayout = () => {
    return (
        <div className="lg:p-12 p-6 flex justify-center  items-center bg-gray-500/10">
            <Outlet></Outlet>
        </div>
    );
};

export default AuthLayout;