import React from 'react'
import yog from './images/OIP (1).webp'
import singlegirl from './images/our-benefits-image.png'
import { Divider } from 'antd'

const Imotional = () => {
  return (
    <div>
        <div className="container-fluid">
            <div className="row">
                <div className="col-lg-3 mx-5 ">
                    <div style={{
                            padding: '30px 25px',
                            width: '260px',
                            height: '320px',
                            textAlign: 'center'
                        }}>
                            <img src={yog} alt="Icon" style={{ height: '70px', marginBottom: '20px' }} />
                            <h5 style={{ fontFamily: 'Playfair Display, serif', fontWeight: '500' }}>Yoga For Balance</h5>
                            <p className="text-secondary mt-3" style={{ fontSize: '14px' }}>
                                Achieve harmony of body and spirit through gent practices designed to enhance physical stability, mental clarity.
                            </p>
                        </div>
                        <hr />
                          <div style={{
                            padding: '30px 25px',
                            width: '260px',
                            height: '320px',
                            textAlign: 'center'
                        }}>
                            <img src={yog} alt="Icon" style={{ height: '70px', marginBottom: '20px' }} />
                            <h5 style={{ fontFamily: 'Playfair Display, serif', fontWeight: '500' }}>Yoga For Balance</h5>
                            <p className="text-secondary mt-3" style={{ fontSize: '14px' }}>
                                Achieve harmony of body and spirit through gent practices designed to enhance physical stability, mental clarity.
                            </p>
                        </div>
                        </div>
                <div className="col-lg-4">
                    <img src={singlegirl} alt="" style={{ width: "400px", height: '600px' }} />
                </div>
        <div className="col-lg-3 mx-auto">
                    <div style={{
                            padding: '30px 25px',
                            width: '260px',
                            height: '320px',
                            textAlign: 'center'
                        }}>
                            <img src={yog} alt="Icon" style={{ height: '70px', marginBottom: '20px' }} />
                            <h5 style={{ fontFamily: 'Playfair Display, serif', fontWeight: '500' }}>Yoga For Balance</h5>
                            <p className="text-secondary mt-3" style={{ fontSize: '14px' }}>
                                Achieve harmony of body and spirit through gent practices designed to enhance physical stability, mental clarity.
                            </p>
                        </div>
                        <hr />
                          <div style={{
                            padding: '30px 25px',
                            width: '260px',
                            height: '320px',
                            textAlign: 'center'
                        }}>
                            <img src={yog} alt="Icon" style={{ height: '70px', marginBottom: '20px' }} />
                            <h5 style={{ fontFamily: 'Playfair Display, serif', fontWeight: '500' }}>Yoga For Balance</h5>
                            <p className="text-secondary mt-3" style={{ fontSize: '14px' }}>
                                Achieve harmony of body and spirit through gent practices designed to enhance physical stability, mental clarity.
                            </p>
                        </div>
                        </div>            </div>
        </div>
    </div>
  )
}

export default Imotional
