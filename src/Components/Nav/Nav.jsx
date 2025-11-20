import React, { useRef } from "react";
import navCSS from './../Nav/Nav.module.css'

import logo from './../../assets/logo.png'

function Nav() {

    const menu = useRef();

    const Showmenu = () => {
        menu.current.classList.toggle(navCSS.active);
    }   


    return(
        <>
            <div className={navCSS.nav}>
                <div className={navCSS.logo}>
                    <img src={logo} alt="logo" />
                </div>

                <ul ref={menu}>
                    <li><a href="#hero">Home</a></li>
                    <li><a href="#service">Service</a></li>
                    <li><a href="#work">Works</a></li>
                    <li><a href="#skils">Skils</a></li>
                    <li><a href="#blog">Blogs</a></li>
                    <li><a href="#contact">Contact</a></li>

                    <button>Hire Me</button>
                </ul>

                <i className="ri-bar-chart-horizontal-line" onClick={Showmenu}></i>
            </div>
        </>
    )
}

export default Nav;