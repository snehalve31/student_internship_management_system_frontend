import React from 'react'
import plain from "./images/OIP (1).webp"
import group from "./images/OIP (1).webp"
import relax from "./images/OIP (1).webp"
import breathe from './images/OIP (1).webp'
import yogaImage from './images/what-we-benefit-image.jpg'
const Holisticard = () => {
  return (
    <div className="container-fluid py-5" style={{ backgroundColor: '#1a1a1a', borderRadius: '30px', width:'90%' }}>
  <div className="row align-items-center">
    {/* Left Content */}
    <div className="col-lg-8">
      <div className="row text-white">
        {/* Item 1 */}
        <div className="col-md-6 d-flex mb-4">
          <img src={plain} alt="icon" style={{ width: '50px', height: '50px', marginRight: '15px' }} />
          <div>
            <h5 style={{ color: 'white', fontFamily: 'Playfair Display, serif' }}>Holistic Wellness Programs</h5>
            <p className="text mb-0"  style={{ color:'white'}}>Experience a approach to well-being with programs that combine.</p>
          </div>
        </div>

        {/* Item 2 */}
        <div className="col-md-6 d-flex mb-4">
          <img src={group} alt="icon" style={{ width: '50px', height: '50px', marginRight: '15px' }} />
          <div>
            <h5 style={{ color: 'white', fontFamily: 'Playfair Display, serif' }}>Group Meditation Sessions</h5>
            <p className="text mb-0 " style={{ color:'white'}}>Experience a approach to well-being with programs that combine.</p>
          </div>
        </div>

        {/* Item 3 */}
        <div className="col-md-6 d-flex mb-4">
          <img src={relax} alt="icon" style={{ width: '50px', height: '50px', marginRight: '15px' }} />
          <div>
            <h5 style={{ color: 'white', fontFamily: 'Playfair Display, serif' }}>Relaxation Techniques</h5>
            <p className="text mb-0"  style={{ color:'white'}}>Experience a approach to well-being with programs that combine.</p>
          </div>
        </div>

        {/* Item 4 */}
        <div className="col-md-6 d-flex mb-4">
          <img src={breathe} alt="icon" style={{ width: '50px', height: '50px', marginRight: '15px' }} />
          <div>
            <h5 style={{ color: 'white', fontFamily: 'Playfair Display, serif' }}>Breathwork Practices</h5>
            <p className="text mb-0"  style={{ color:'white'}}>Experience a approach to well-being with programs that combine.</p>
          </div>
        </div>
      </div>
    </div>

    {/* Right Image */}
    <div className="col-lg-4 text-center mt-4 mt-lg-0">
      <img
        src={yogaImage}
        alt="Yoga Meditation"
        style={{ width: '100%', borderRadius: '30px', objectFit: 'cover', maxHeight: '500px' }}
      />
    </div>
  </div>
</div>

  )
}

export default Holisticard