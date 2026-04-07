import React from 'react';
import Header from '../Header/Header';
import { Outlet } from 'react-router';
import Footer from '../Footer/Footer';
import Sidebar from '../Sidebar/Sidebar';
import './Root.css'

const Root = () => {
    return (
        <div>
            {/* fixed part */}
            <Header></Header>
            
            <div className='main-holder'>
                <aside>
                    <Sidebar></Sidebar>
                </aside>
                <Outlet></Outlet>
            </div>
            
            <Footer></Footer>

        </div>
    );
};

export default Root;