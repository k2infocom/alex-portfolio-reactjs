import React from "react";
import skilsCSS from './../Skils/Skils.module.css';

import figma from './../../assets/figma.svg';
import sketch from './../../assets/sketch.svg';
import xd from './../../assets/xd.svg';
import wp from './../../assets/wp.svg';
import react from './../../assets/react.svg';
import js from './../../assets/js.svg';

function Skils (){
    return(
        <>
            <div className={skilsCSS.Skils_wrapper} id="skils">
                <h1 className="title">My Skils</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore quae impedit ipsa.</p>


                <div className={skilsCSS.Skils_card_wrapper}>
                    <div className={skilsCSS.Skils_card}>
                        <img src={figma} alt="" />
                        <h3>92%</h3>
                    </div>
                    <div className={skilsCSS.Skils_card}>
                        <img src={sketch} alt="" />
                        <h3>94%</h3>
                    </div>
                    <div className={skilsCSS.Skils_card}>
                        <img src={xd} alt="" />
                        <h3>86%</h3>
                    </div>
                    <div className={skilsCSS.Skils_card}>
                        <img src={wp} alt="" />
                        <h3>89%</h3>
                    </div>
                    <div className={skilsCSS.Skils_card}>
                        <img src={react} alt="" />
                        <h3>79%</h3>
                    </div>
                    <div className={skilsCSS.Skils_card}>
                        <img src={js} alt="" />
                        <h3>75%</h3>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Skils;