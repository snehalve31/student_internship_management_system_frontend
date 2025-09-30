import React from 'react'
import dyan from "./images/testimonial-image.jpg"
import abus from './images/icon-sub-heading.svg'
import facts from "./images/faqs-image.jpg"

const Texrmonial = () => {
    return (
        <div>
            <div className="row  mt-5 mx-5">
                <div className="col-lg-6  col-md-12 col-sm-12">
                    <img src={dyan} alt="" className="hover-effect mx-5" style={{ width: '550px', height: '500px', borderRadius: '25px' }} />
                    <div className="container mt-5" >
                        <div className="custom-card text-white p-4 rounded-4 d-flex flex-column justify-content-between">
                            <div className="d-flex justify-content-between align-items-start flex-wrap">
                                <div>
                                    <h2 className="custom-heading">Try A Free Class Today!</h2>
                                </div>
                                <div className="d-flex align-items-center gap-2 mt-2">
                                    <button className="btn btn-light fw-bold px-3 py-1 rounded-pill">30K+</button>
                                    <div className="fw-semibold">Worldwide Client</div>
                                </div>
                            </div>

                            <div className="mt-4 text-secondary">
                                <p>
                                    Experience the benefits of yoga with a free trial class! Discover how mindful movement,
                                    techniques, and guided relaxation can enhance your well-being. No matter your skill level,
                                    this is the perfect.
                                </p>
                            </div>

                            <div className="d-flex justify-content-end mt-3">
                                <div className="arrow-circle">
                                    <span>&#8599;</span> {/* ↗ */}
                                </div>
                            </div>
                        </div>
                    </div>          </div>

                <div className="col-lg-6 col-md-6 col-sm-12">
                    <div className="row">
                        <div className="col-lg-6 d-flex">
                            <img src={abus} alt="" style={{ width: '18px', height: '25px', marginRight: '12px' }} />
                            <h5 style={{ letterSpacing: '4px' }}>TESTIMONIALS</h5>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-10">
                            <h1 className='yogameditaion'> Real stories transformation  <span> and growth</span></h1>
                        </div>
                    </div>
                    <div className="row" style={{ backgroundColor: '#ffffff', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', width: '550px', }}>
                        <div className="col-lg-10">
                            <div className="row">
                                <div className="col-lg-7 d-flex ">
                                    <img src={facts} alt="" style={{ width: '80px', height: '70px', borderRadius: '50%' }} />
                                    <div className='sarah mx-3'>
                                        <h5>Sarah Miller </h5>
                                        <p className=' founder text-secondary'> Founder & Lead Yoga Instructor</p>
                                    </div>

                                </div>
                            </div>
                            <div className="row">
                                <div className="col-lg-8 text-secondary " style={{ width: '600px' }}>
                                    <p>“Joining this yoga and meditation program was life-changing. I feel more balanced, focused, and at peace than ever before The instructors are knowledgeable, patient, and truly inspiring.”</p>
                                </div>
                            </div>
                            <div className="row">
                                <div class="star-rating">
                                    ★★★★★
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row " style={{ backgroundColor: '#ffffff', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', width: '550px', marginTop: '19%' }}>
                    <div className="col-lg-10">
                        <div className="row">
                            <div className="col-lg-7 d-flex ">
                                <img src={facts} alt="" style={{ width: '80px', height: '70px', borderRadius: '50%' }} />
                                <div className='sarah mx-3'>
                                    <h5>Sarah Miller </h5>
                                    <p className=' founder text-secondary'> Founder & Lead Yoga Instructor</p>
                                </div>

                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-8 text-secondary " style={{ width: '600px' }}>
                                <p>“Joining this yoga and meditation program was life-changing. I feel more balanced, focused, and at peace than ever before The instructors are knowledgeable, patient, and truly inspiring.”</p>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4" >
                                <div class="star-rating">
                                    ★★★★★
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
         </div>
    
    )
}

export default Texrmonial