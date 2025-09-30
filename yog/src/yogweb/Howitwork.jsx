import React from 'react'
import song from "./images/icon-sub-heading.svg"
import strech from './images/how-work-image.png'
const Howitwork = () => {
    return (
        <div>
            <div className="container-fluid mt-5">
                <div className="row">
                    <div className="col-lg-6">
                        <div className="row">
                            <div className="col-lg-6 d-flex mx-5">
                                <img src={song} alt="" style={{ width: '18px', height: '25px', marginRight: '12px' }} />
                                <h5 style={{ letterSpacing: '4px' }}>HOW IT WORK</h5>
                            </div>
                        </div>
                        <div className="row mx-5">
                            <div className="col-lg-11"><h1 className='whatwe'>Discover our yoga and <span>meditation process</span></h1>
                            </div>
                        </div>
                        <hr />
                        <div className="row mx-5">
                            <div className="col-lg-10">
                                <div className="row d-flex">
                                    <div className="col-lg-1">
                                        <h3>01</h3>
                                    </div>
                                    <div className='col-lg-11 text-secondary' >
                                        <h4>Choose Your Yoga Practic</h4>
                                        <p>Foster a sense of belonging with our supportive community your journey, exchange experiences.</p>
                                    </div>
                                </div>

                            </div>
                        </div>
                         <div className="row mx-5 mt-5">
                            <div className="col-lg-10">
                                <div className="row d-flex">
                                    <div className="col-lg-1">
                                        <h3>02</h3>
                                    </div>
                                    <div className='col-lg-11 text-secondary' >
                                        <h4>Choose Your Yoga Practic</h4>
                                        <p>Foster a sense of belonging with our supportive community your journey, exchange experiences.</p>
                                    </div>
                                </div>

                            </div>
                        </div> 
                         <div className="row mx-5 mt-5">
                            <div className="col-lg-10">
                                <div className="row d-flex">
                                    <div className="col-lg-1">
                                        <h3>03</h3>
                                    </div>
                                    <div className='col-lg-11 text-secondary' >
                                        <h4>Choose Your Yoga Practic</h4>
                                        <p>Foster a sense of belonging with our supportive community your journey, exchange experiences.</p>
                                    </div>
                                </div>

                            </div>
                        </div> 
                    </div>
                    <div className="col-lg-6">
                        <img src={strech} alt=""  style={{width:'600px',height:'600px'}}/>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Howitwork