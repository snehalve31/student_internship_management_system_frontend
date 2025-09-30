import React from 'react'
import tadasan from "./images/what-we-image.png"
import doted from "./images/what-we-bg-shape.svg"
import namste from "./images/icon-sub-heading.svg"
import imag from "./images/icon-sub-heading.svg"
import Icon, { ArrowRightOutlined } from '@ant-design/icons'; 

const Tadasan = () => {
    return (
        <div>
            <div className="container-fluid" style={{border:'1px solid black ' ,height:'780px'}}>
                <div className="row">
                    <div className="col-lg-12" style={{ justifyContent: 'center', alignItems: 'center', display: 'flex' }}>
                        <button style={{ borderRadius: "12px", background: 'orange', border: 'none', margin: '5px' }}>
                            free
                        </button>
                        <p>Let’s make something great work together.<span style={{ textDecoration: 'underline' }}> Get Free Quote</span></p>
                    </div>
                    <div className="row">
                        <div className="col-lg-6 col-md-6 col-sm-12" style={{ position: 'relative', display: 'inline-block' }}>
                            <img src={doted} alt="" style={{ position: 'absolute', marginTop: '10%', zIndex: '1', width: "656px", height: '750px' }} />
                            <img src={tadasan} alt="" style={{ marginBottom: '100%', position: 'relative', zIndex: '2', width: "100%" }} />
                        </div>

                        <div className="col-lg-6  col-md-12 col-sm-12">
                            <div className="row  mt-5">
                                <div className="col-lg-6 col-md-6 col-sm-6 d-flex ">
                                    <img src={imag} alt="" style={{ width: '18px', height: '25px', marginRight: '12px' }} />
                                    <h5 style={{ letterSpacing: '4px' }}>ABOUT US</h5>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-lg-10">
                                    <h1 className="whatwedo">
                                        Transforming lives through <span>yoga and meditation</span>
                                    </h1>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-lg-10 text-secondary">
                                    <p>Discover inner peace and well-being through yoga Our practice combines physical movement, mindfulness, and breathing techniques to help you achieve balance, reduce stress, and foster personal growth.</p>
                                </div>
                            </div>

                            <div className="row mt-4">
                                <div className="col-lg-6 col-md-6 col-sm-12">
                                    <ul style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
                                        <li>Mindful Movement For Balance</li>
                                        <li>Personalized Wellness Programs</li>
                                    </ul>
                                </div>
                                <div className="col-lg-6 col-md-6 col-sm-12">
                                    <ul style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
                                        <li>Guided Meditation For Clarity</li>
                                        <li>Yoga For Every Skill Level</li>
                                    </ul>
                                </div>
                            </div>

                          <button className="contactbutton mt-5 ">
                                    View All Services <span className="icon"><ArrowRightOutlined /></span>
                                </button>
                        
                    </div>
                </div>
            </div>
        </div>
        </div >
    )
}

export default Tadasan