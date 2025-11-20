import React from "react";
import headerCSS from './../Header/Header.module.css'

import heroImage from './../../assets/hero.png'

function Header(){
    return(
        <>
            <div className={headerCSS.hero} id="hero">
                <div className={headerCSS.content}>
                    <h3>Hello I am Alex</h3>
                    <h1>Web Designer + Web Developer</h1>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nostrum ipsum dolorem ut delectus quo. Unde?</p>

                    <div className={headerCSS.home_btns}>
                        <button>Hire Me</button>

                        <div className={headerCSS.social}>
                            <i className="fa-brands fa-facebook-f" id={headerCSS.facebook}></i>
                            <i className="fa-brands fa-instagram"></i>
                            <i className="fa-brands fa-linkedin-in"></i>
                            <i className="fa-brands fa-github"></i>
                        </div>
                    </div>
                </div>
                <div className={headerCSS.heroImage}>
                    <img src={heroImage} alt="HeroImage"></img>
                </div>
            </div>
        </>
    )
}

export default Header