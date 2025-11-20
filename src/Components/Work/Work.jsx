import React from "react";
import workCSS from './../Work/Work.module.css';

import img1 from './../../assets/Filter_pic_1.jpg'
import img2 from './../../assets/Filter_pic_2.jpg'
import img3 from './../../assets/Filter_pic_3.jpg'
import img4 from './../../assets/Filter_pic_4.jpg'

function Work() {
    return(
        <>
          <div className={workCSS.work_wrapper} id="work">
            <h1 className="title">My Recent Work</h1>  
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti iste temporibus dicta aliquam iusto nostrum maiores numquam facilis, ab voluptatum.</p>

            <div className={workCSS.work_Card_wrapper}>
                <div className={workCSS.work_filter_wrapper}>
                    <div className={`${workCSS.filter} ${workCSS.activeFilter}`}>
                        <p>All</p>
                    </div>
                    <div className={workCSS.filter}>
                        <p>UI/UX Designer</p>
                    </div>
                    <div className={workCSS.filter}>
                        <p>Branding</p>
                    </div>
                    <div className={workCSS.filter}>
                        <p>Apps</p>
                    </div>
                </div>

                <div className={workCSS.workImages}>
                    <div className={workCSS.workImage}>
                        <img src={img1} alt="" />
                    </div>
                    <div className={workCSS.workImage}>
                        <img src={img2} alt="" />
                    </div>
                    <div className={workCSS.workImage}>
                        <img src={img3} alt="" />
                    </div>
                    <div className={workCSS.workImage}>
                        <img src={img4} alt="" />
                    </div>
                </div>
            </div>
          </div>  
        </>
    )
}

export default Work;