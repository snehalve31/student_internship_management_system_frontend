import React from 'react'
import iconsub from './images/icon-sub-heading.svg'
import Icon, { ArrowRightOutlined } from '@ant-design/icons'; 
const Ourbenifits = () => {
    return (
        <div>
            <div className="container">
                <div className="row">
                   <div className="col-lg-6">
                    <div className="row mt-5">
                        <div className="col-lg-6 d-flex">
                            <img src={iconsub} alt="" style={{width:'61',height:'60'}}/>
                            <h4>OUR BENEFITS</h4>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-12">
                            <h2 className='head'>Comprehensive yoga and <span>meditation services</span></h2>
                        </div>
                    </div>
                   </div>
                   <div className="col-lg-6">
                    
                          <button className="contactbutton mt-5 ">
                                    View All Services <span className="icon "><ArrowRightOutlined /></span>
                                </button>
                   </div>
                </div>
            </div>

        </div>
    )
}

export default Ourbenifits