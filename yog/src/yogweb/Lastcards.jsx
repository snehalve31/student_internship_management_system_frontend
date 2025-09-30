import React from 'react'
import Icon, { ArrowRightOutlined } from '@ant-design/icons';
import Posttt from './images/post-1.jpg'
const Lastcards = () => {
    return (
        <div>
            <div className="container">
                <div className="row gap-5 ">
                    <div className="col-lg-4 " style={{ width: '400px', height: '450px', borderRadius: '12px', backgroundColor: '#ffffff', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                        <div className="row mx-1 " >
                            <div className="col-lg-6 mt-5" >
                                <img src={Posttt} alt="" style={{ width: '350px', height: '210px', borderRadius: '12px' }} />
                            </div>
                            <div>
                                <p className='chakra mt-5'>Chakra Balancing Through Yoga And Meditation</p>
                            </div>
                            <div>
                                <button className="contactbutton" style={{ width: '50%', height: '100%' }}>
                                    Read More<span className="icon "><ArrowRightOutlined /></span>
                                </button>
                            </div>
                        </div>

                    </div>
                    <div className="col-lg-4 " style={{ width: '400px', height: '450px', borderRadius: '12px', backgroundColor: '#ffffff', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                        <div className="row mx-1 " >
                            <div className="col-lg-6 mt-5" >
                                <img src={Posttt} alt="" style={{ width: '350px', height: '210px', borderRadius: '12px' }} />
                            </div>
                            <div>
                                <p className='chakra mt-5'>Chakra Balancing Through Yoga And Meditation</p>
                            </div>
                            <div>
                                <button className="contactbutton" style={{ width: '50%', height: '100%' }}>
                                    Read More<span className="icon "><ArrowRightOutlined /></span>
                                </button>
                            </div>
                        </div>

                    </div>                    

                      <div className="col-lg-4 " style={{ width: '400px', height: '450px', borderRadius: '12px', backgroundColor: '#ffffff', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                        <div className="row mx-1 " >
                            <div className="col-lg-6 mt-5" >
                                <img src={Posttt} alt="" style={{ width: '350px', height: '210px', borderRadius: '12px' }} />
                            </div>
                            <div>
                                <p className='chakra mt-5'>Chakra Balancing Through Yoga And Meditation</p>
                            </div>
                            <div>
                                <button className="contactbutton" style={{ width: '50%', height: '100%' }}>
                                    Read More<span className="icon "><ArrowRightOutlined /></span>
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Lastcards