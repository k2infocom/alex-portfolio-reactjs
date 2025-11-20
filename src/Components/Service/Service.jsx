import React from "react";
import serviceCSS from './../Service/Service.module.css';

function Service(){
    return(
        <div className={serviceCSS.service_wrapper} id="service">
            <h1 className="title">My Quality Services</h1>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit accusantium delectus assumenda.</p>

            <div className={serviceCSS.services_cards}>
                <div className={serviceCSS.service_card}>
                    <h4>01</h4>
                    <h2>Branding Design</h2>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Commodi minima sapiente nostrum!</p>
                    <i className="fa fa-arrow-right"></i>
                </div>
                <div className={serviceCSS.service_card}>
                    <h4>02</h4>
                    <h2>Web Design</h2>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Commodi minima sapiente nostrum!</p>
                    <i className="fa fa-arrow-right"></i>
                </div>
                <div className={serviceCSS.service_card}>
                    <h4>03</h4>
                    <h2>UI/UX Design</h2>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Commodi minima sapiente nostrum!</p>
                    <i className="fa fa-arrow-right"></i>
                </div>
                <div className={serviceCSS.service_card}>
                    <h4>04</h4>
                    <h2>Graphic Design</h2>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Commodi minima sapiente nostrum!</p>
                    <i className="fa fa-arrow-right"></i>
                </div>
            </div>
            
        </div>
    )
}

export default Service;