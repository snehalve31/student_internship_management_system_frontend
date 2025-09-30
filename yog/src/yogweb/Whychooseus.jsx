import React from 'react'
import abus from './images/icon-sub-heading.svg'
import whyimg from './images/why-choose-image.jpg'
import yog from './images/OIP (1).webp'
const Whychooseus = () => {
    return (
        <div>
            <div className="container">
                <div className="row mt-5">
                    <div className="col-lg-6 col-md-6 col-sm-12 ">
                        <div className="row">
                            <div className="col-lg-6 d-flex">
                                <img src={abus} alt="" style={{ width: '18px', height: '25px', marginRight: '12px' }} />
                                <h5 style={{ letterSpacing: '4px' }}>WHY CHOOSE US</h5>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-10">
                                <h1 className='yogameditaion'> Experience excellence in <span>yoga and meditation</span></h1>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6  col-md-16 col-sm-12 text-secondary mt-4">
                        <p>Discover inner peace and well-being through yoga Our practice combines physical movement, mindfulness, and breathing techniques to help you achieve balance, reduce stress, and foster personal growth.</p>
                    </div>
                </div>
                <div className="row w-3">
                    <div className="col-lg-6 col-md-6 col-sm-12 mt-5">
                        <div className="hover-effect-container">
                            <img src={whyimg} alt="" style={{ width: '650px', height: '350px', borderRadius: '12px' }} />
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-12 d-flex gap-4 justify-content-center align-items-start flex-wrap mt-4">
                        {/* Card 1 */}
                        <div style={{
                            backgroundColor: '#ffffff',
                            borderRadius: '20px',
                            padding: '30px 25px',
                            width: '260px',
                            height: '320px',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                            textAlign: 'center'
                        }}>
                            <img src={yog} alt="Icon" style={{ height: '70px', marginBottom: '20px' }} />
                            <h5 style={{ fontFamily: 'Playfair Display, serif', fontWeight: '500' }}>Yoga For Balance</h5>
                            <p className="text-secondary mt-3" style={{ fontSize: '14px' }}>
                                Achieve harmony of body and spirit through gent practices designed to enhance physical stability, mental clarity.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div style={{
                            backgroundColor: '#ffffff',
                            borderRadius: '20px',
                            padding: '30px 25px',
                            width: '260px',
                            height: '320px',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                            textAlign: 'center'
                        }}>
                            <img src={yog} alt="Icon" style={{ height: '70px', marginBottom: '20px' }} />
                            <h5 style={{ fontFamily: 'Playfair Display, serif', fontWeight: '500' }}>Inner Peace Workshops</h5>
                            <p className="text-secondary mt-3" style={{ fontSize: '14px' }}>
                                Achieve harmony of body and spirit through gent practices designed to enhance physical stability, mental clarity.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Whychooseus