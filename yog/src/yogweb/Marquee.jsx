import React from 'react'
import facts from "./images/faqs-image.jpg"
const Marquee = () => {
    return (
        <div>
            <div className="container-fluid">
                <div className="row mt-5">
                    <div className="col-lg-12 c0l-md-12 col-sm-12">
                        <div className="row d-flex">
                            <div className="col-3 mt-5 mx-4">
                                <hr />
                            </div>
                            <div className='col-1 mt-3'><img src={facts} alt="" style={{ width: '80px', height: '80px', borderRadius: '50%' }} /></div>
                            <div className="col-3 mt-5">
                                <hr />
                            </div>
                            <div className='col-1 mt-3'><img src={facts} alt="" style={{ width: '80px', height: '80px', borderRadius: '50%' }} /></div>
                            <div className="col-3 mt-5">
                                <hr />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row mt-4 mb-4">
                    <div className="col-lg-12 col-md-12 col-sm-12">
                        <div class="marquee-wrapper">
  <div class="marquee-content">
    <h1>Mindful Movement*</h1>
    <h1>Yoga Journey * </h1>
     <h1>Flex & Relax * </h1>
    <h1>Calm & Balance *</h1>
    <h1>Serene Flow * </h1>

  </div>
</div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-12">
                        <div className="row d-flex">
                            <div className="col-3 mt-5 mx-4">
                                <hr />
                            </div>
                            <div className='col-1 mt-3'><img src={facts} alt="" style={{ width: '80px', height: '80px', borderRadius: '50%' }} /></div>
                            <div className="col-3 mt-5">
                                <hr />
                            </div>
                            <div className='col-1 mt-3'><img src={facts} alt="" style={{ width: '80px', height: '80px', borderRadius: '50%' }} /></div>
                            <div className="col-3 mt-5">
                                <hr />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Marquee
