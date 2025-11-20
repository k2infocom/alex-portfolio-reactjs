import React from "react";
import contactCSS from './../Contact/Contact.module.css'

function Contact() {
    return(
        <>
            <div className={contactCSS.contact_wrapper} id="contact">
                <div className={contactCSS.form}>
                    <h1>Lets Work Together</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit enim mollitia aperiam, quo ex quae.</p>

                    <div>
                        <input type="text" placeholder="First Name"/>
                        <input type="text" placeholder="Last Name"/>
                    </div>
                    <div>
                        <input type="email" placeholder="Email"/>
                        <input type="password" placeholder="Password"/>
                    </div>
                    <select>
                        <option value="BD">Branding Design</option>
                        <option value="WD">Web Design</option>
                        <option value="UIUX">UI/UX Design</option>
                        <option value="App">App Design</option>
                    </select>
                    <textarea cols="30" rows="10" placeholder="Message"></textarea>
                    <button>Send Message</button>
                </div>

                <div className={contactCSS.details}>
                    <div>
                        <i className="fa-solid fa-phone"></i>
                        <h3>Phone <small>+01 5555 125125</small></h3>
                    </div>
                    <div>
                        <i className="fa-solid fa-location-dot"></i>
                        <h3>Address <small>Warne Park Street Pine FL , 332211 New York</small></h3>
                    </div>
                    <div>
                        <i className="fa-solid fa-envelope"></i>
                        <h3>Email <small>example@gmail.com</small></h3>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Contact;