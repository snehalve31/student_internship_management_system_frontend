import React from 'react'
import img from "./images/about-us-img.png"
import imag from "./images/icon-sub-heading.svg"
import yogicon from "./images/OIP.webp"
import yogiconn from "./images/OIP (1).webp"
import Icon, { ArrowRightOutlined } from '@ant-design/icons'; 

const About = () => {
  return (
    <div>
    <div className="contanerr-fluid">
                <div className="row mt-5  ms-3" >
                    <div className="col-lg-6 col-md-6 col-sm-12">
                        <div className='d-flex'>
                            <img src={img} alt="" style={{ width: "556px", height: '750px' }} />
                            <div style={{ height: '600px' }}>
                                <h1 className="about-us-vertical" style={{
                                    writingMode: 'sideways-lr', marginTop: '300px', position: 'absolute', left: '500px', top: '700px', height: '400px'
                                    , fontWeight: 'bold'
                                }}>ABOUT US</h1>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-12 ">
                        <div className="row  mt-5">
                            <div className="col-lg-6 col-md-6 col-lg-6 d-flex ">
                                <img src={imag} alt="" style={{ width: '18px', height: '25px', marginRight: '12px' }} />
                                <h5 style={{ letterSpacing: '4px' }}>ABOUT US</h5>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-10">
                                <h1 className="transform-title">
                                    Transforming lives through <span>yoga and meditation</span>
                                </h1>                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-10 text-secondary">
                                <p>Discover inner peace and well-being through yoga Our practice combines physical movement, mindfulness, and breathing techniques to help you achieve balance, reduce stress, and foster personal growth.</p>
                            </div>
                        </div>
                        <div className="row mt-5">
                            <div className="col-lg-2 col-md-2 col-sm-2 " style={{}}>
                                <img src={yogicon} alt="" style={{ width: '65px', height: '64px' }} />
                            </div>
                            <div className="col-lg-8 col-md-7 col-sm-7">
                                <h5> Community Support and Encouragement</h5>
                                <p className='foster text-secondary'> Foster a sense of belonging with our supportive community. Share your journey, exchange experiences.</p>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-2 col-md-2 col-sm-2" style={{}}>
                                <img src={yogiconn} alt="" style={{ width: '62px', height: '64px' }} />
                            </div>
                            <div className="col-lg-8 col-md-7 col-sm-7">
                                <h5>Enhanced Physical Flexibility and Strength</h5>
                                <p className='foster text-secondary'>Foster a sense of belonging with our supportive community. Share your journey, exchange experiences.</p>
                            </div>
                        </div>
                        <div className="row mt-5">
                            <div className="col-lg-4 col-mg-4 col-sm-4">
                                <button className="moreabout-btn">
                                    <span>More About Us</span>
                                    <span className="icon"><ArrowRightOutlined /></span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

    </div>
  )
}

export default About