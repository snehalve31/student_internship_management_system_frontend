import React from 'react'
import iconsub from './images/icon-sub-heading.svg'
import Icon, { ArrowRightOutlined } from '@ant-design/icons'; 

const Latestblog = () => {
  return (
    <div>
        <div className="row d-flex">
            <div className="col-lg-6 mx-5 mt-5">
                <div className="row ">
                    <div className="col-lg-6 d-flex">
                         <img src={iconsub} alt="" style={{width:'61',height:'60'}}/>
                            <h4>OUR BENEFITS</h4>
                    </div>
                </div>
                <div className="row">
                        <div className="col-lg-10">
                            <h2 className='head'>Explore our latest <span>yoga insights</span> </h2>
                        </div>
                    </div>
            </div>
            <div className="col-lg-5">
                    
                          <button className="contactbutton mt-5 ">
                                    View All Post <span className="icon "><ArrowRightOutlined /></span>
                                </button>
                   </div>
        </div>

    </div>
  )
}

export default Latestblog