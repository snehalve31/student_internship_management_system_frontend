import React from 'react'
import cardd from "./images/images.png"
import imag from "./images/icon-sub-heading.svg"
import Icon, { ArrowRightOutlined } from '@ant-design/icons'; 

const Card = () => {
  return (
    <div>
 <div className="container-fluid">
                <div className="row">
                    <div className="col-lg-6">
                        <div className="row  mt-5 mx-5">
                            <div className="col-lg-6 col-md-6 col-lg-6 d-flex ">
                                <img src={imag} alt="" style={{ width: '18px', height: '25px', marginRight: '12px' }} />
                                <h5 style={{ letterSpacing: '4px' }}>SERVICES</h5>
                            </div>
                        </div>
                        <div className="row mx-5" >
                            <div className="col-lg-10 col-md-10 col-sm-12">
                                <h2 className=' meditation'>Comprehensive yoga and <span>meditation services</span></h2>

                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 ">
                        <div className="row ">
                            <div className="col-lg-12 col-md-12 col-sm-12 mt-5" >
                                <button className="view-services-btn ">
                                    View All Services <span className="icon"><ArrowRightOutlined /></span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row m-5">
                    <div className="col-lg-3">
                        <div className="service-card">
                            <div className='cardicon d-flex'>
                                <div>
                                    <img src={cardd} alt="" style={{ width: '62px', height: '64px', backgroundColor: 'transparent !important', border: 'none' }} />
                                </div>
                                <div className="icon-circle" style={{ marginLeft: '100px' }}>
                                    <span className="arrow">↗</span>
                                </div>
                            </div>
                            <h3 className="title mt-5">Beginner Yoga Classes</h3>
                            <p className="description">
                                Learn foundational poses and techniques yoga journey.
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div className="service-card">
                            <div className='cardicon d-flex'>
                                <div>
                                    <img src={cardd} alt="" style={{ width: '62px', height: '64px', backgroundColor: 'transparent !important', border: 'none' }} />
                                </div>
                                <div className="icon-circle" style={{ marginLeft: '100px' }}>
                                    <span className="arrow">↗</span>
                                </div>
                            </div>
                            <h3 className="title mt-5">Beginner Yoga Classes</h3>
                            <p className="description">
                                Learn foundational poses and techniques yoga journey.
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div className="service-card">
                            <div className='cardicon d-flex'>
                                <div>
                                    <img src={cardd} alt="" style={{ width: '62px', height: '64px', backgroundColor: 'transparent !important', border: 'none' }} />
                                </div>
                                <div className="icon-circle" style={{ marginLeft: '100px' }}>
                                    <span className="arrow">↗</span>
                                </div>
                            </div>
                            <h3 className="title mt-5">Beginner Yoga Classes</h3>
                            <p className="description">
                                Learn foundational poses and techniques yoga journey.
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div className="service-card">
                            <div className='cardicon d-flex'>
                                <div>
                                    <img src={cardd} alt="" style={{ width: '62px', height: '64px', backgroundColor: 'transparent !important', border: 'none' }} />
                                </div>
                                <div className="icon-circle" style={{ marginLeft: '100px' }}>
                                    <span className="arrow">↗</span>
                                </div>
                            </div>
                            <h3 className="title mt-5">Beginner Yoga Classes</h3>
                            <p className="description">
                                Learn foundational poses and techniques yoga journey.
                            </p>
                        </div>
                    </div>

                </div>
            </div>


    </div>
  )
}

export default Card;