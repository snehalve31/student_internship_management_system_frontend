import React from 'react'
import iconsub from './images/icon-sub-heading.svg'
import ashtang from "./images/features-image-1.png"
import featare from "./images/feature5.jpg"
import feataree from "./images/features-image-4.png"
const Ourfrareuers = () => {
  return (
    <div>
      <div className="container-fluid">
        <div className="row px-5">
          <div className="col-lg-5 col-md-6 col-sm-6 mx-5">
            <div className="row ">
              <div className="col-lg-5 d-flex mt-5">
                <img src={iconsub} alt="" style={{ width: '60px', height: '60px', }} />
                <h5 style={{ letterSpacing: '4px' }}>OUR FEATURES</h5>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-8">
                <h1>Unlock wellness through  <span className='yogameditaion'>unique yoga features </span></h1>
              </div>
            </div>
            <div className="row ">
              <div className="col-lg-6 " style={{ backgroundColor: '#ffffff', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', width: '550px', }}>
                <div>
                  <h6 style={{ marginTop: '10px' }}>ASHTANGA YOGA</h6>
                  <p>Healing Retreats And Workshops</p>

                </div>
                <img src={ashtang} alt="" style={{ height: '500px', width: '400px', borderRadius: '12px' }} />
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 ">
            <p className='textt text-secondary mt-5'>Join us to experience expert-guided yoga and meditation practices designed to enhance your physical health, mental clarity, and overall well-being.</p>
            <div>
              <img src={featare} alt="" style={{ width: '650px', height: '300px', marginTop: '25%', borderRadius: '12px' }} />
            </div>
           <div className="row ">
            <div className="col-6">
               <div className=' acc d-flex mt-5' style={ {width:'300px',height:"2oopx", borderRadius: '12px',backgroundColor: '#ffffff', boxShadow: '0 4px 20px rgba(0,0,0,0.05)'}}>
              <h6 style={{marginTop:'50%'}} className='a mx-3'>ASHTANGA
                <p>Stress-Relief Programs</p>
              </h6>
              <img src={feataree} className="ab mt-5" alt="" style={{ width: '200px',height:'200px' }} />
           
            </div>
            </div>
              <div className="col-6">
               <div className=' acc d-flex mt-5' style={ {width:'300px',height:"2oopx", borderRadius: '12px',backgroundColor: '#ffffff', boxShadow: '0 4px 20px rgba(0,0,0,0.05)'}}>
              <h6 style={{marginTop:'50%'}} className='a mx-3'>ASHTANGA
                <p>Stress-Relief Programs</p>
              </h6>
              <img src={feataree} className="ab mt-5" alt="" style={{ width: '200px',height:'200px' }} />
           
            </div>
            </div>
           </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Ourfrareuers