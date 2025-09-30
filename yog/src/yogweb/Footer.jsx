import React from 'react';
import logo from './images/main_logo.jpeg';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';
import { IoPaperPlaneSharp } from 'react-icons/io5';

const Footer = () => {
  return (
    <div className="container-fluid" style={{ backgroundColor: '#394334', color: 'white' }}>
      {/* Top Row */}
      <div className="row align-items-center py-5 px-3">
        {/* Logo */}
        <div className="col-lg-3 text-center mb-3 mb-lg-0">
          <img src={logo} alt="Logo" style={{ width: '180px', height: '180px' }} />
        </div>

        {/* Vertical Line */}
        <div className="col-lg-1 d-none d-lg-flex justify-content-center">
          <div style={{ borderLeft: '2px solid #a39374', height: '100px' }}></div>
        </div>

        {/* Tagline */}
        <div className="col-lg-6 text-center">
          <h6 style={{ fontSize: '18px' }}>
            Holistic practices for inner peace, focus, and overall well-being.
          </h6>
        </div>

        {/* Social Icons */}
        <div className="col-lg-2 text-center mt-4 mt-lg-0">
          <div className="d-flex justify-content-center gap-3">
            <div
              style={{
                backgroundColor: '#c2ac87',
                borderRadius: '50%',
                width: '35px',
                height: '35px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FaFacebookF color="#394334" />
            </div>
            <div
              style={{
                backgroundColor: '#c2ac87',
                borderRadius: '50%',
                width: '35px',
                height: '35px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FaInstagram color="#394334" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Divider */}
      <hr style={{ borderColor: '#616b54', margin: '0 80px' }} />

      {/* Bottom Row */}
      <div className="row py-5 px-3">
        {/* Quick Links */}
        <div className="col-md-2 mb-4">
          <h5 style={{ fontFamily: 'serif' }}>Quick Link</h5>
          <p>Home</p>
          <p>About us</p>
          <p>Services</p>
          <p>Blogs</p>
        </div>

        {/* Services */}
        <div className="col-md-3 mb-4">
          <h5 style={{ fontFamily: 'serif' }}>Services</h5>
          <p>Beginner Yoga Classes</p>
          <p>Stress Relief Sessions</p>
          <p>Mindful Meditation</p>
          <p>Restorative Yoga</p>
        </div>

        {/* Contact */}
        <div className="col-md-3 mb-4">
          <h5 style={{ fontFamily: 'serif' }}>Contact</h5>
          <p>8830232433 / 9527164900</p>
          <p>Maharshi Patanjali Yoga & Research Foundation</p>
          <p>
            Near Ganesh Temple, A.p Valivade, Tal. Karvir,
            <br /> Dist. Kolhapur 416119
          </p>
        </div>

        {/* Subscription */}
        <div className="col-md-4">
          <h2 style={{ fontFamily: 'serif' }}>
            Subscribe for Yoga Tips <br /> and Inspiration
          </h2>
          <div
            style={{
              backgroundColor: '#4a5542',
              borderRadius: '30px',
              marginTop: '20px',
              padding: '5px 15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <input
              type="text"
              placeholder="Enter Your Email"
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'white',
                flexGrow: 1,
              }}
            />
            <div
              style={{
                backgroundColor: '#c2ac87',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <IoPaperPlaneSharp color="#394334" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
