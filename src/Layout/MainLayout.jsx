import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../page/Navbar';

const MainLayout = () => {
    return (
        <div className='w-[90%] mx-auto' >
            <Navbar></Navbar>
            <Outlet></Outlet>
        </div>
    );
};

export default MainLayout;