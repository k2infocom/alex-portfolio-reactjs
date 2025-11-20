import React from "react";
import footerCSS from './../Footer/Footer.module.css';
import logo from './../../assets/logo.png';
function Footer () {
    return(
        <>
            <div className={footerCSS.footer_wrapper}>
                <img src={logo} alt="" />

                <ul>
                    <li><a href="#hero">Home</a></li>
                    <li><a href="#service">Service</a></li>
                    <li><a href="#work">Works</a></li>
                    <li><a href="#skils">Skills</a></li>
                    <li><a href="#blog">Blogs</a></li>
                </ul>
                <p>All rights reserved © K2infocom 2024</p>
            </div>
        </>
    )
}

export default Footer;