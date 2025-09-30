import React from 'react'
import Icon, { PhoneOutlined, ArrowRightOutlined } from '@ant-design/icons'; 
import About from './About';
// import img from "./images/about-us-img.png"
import imag from "./images/icon-sub-heading.svg"
// import yogicon from "./images/OIP.webp"
// import yogiconn from "./images/OIP (1).webp"

import cardd from "./images/images.png"
// import tadasan from "./images/what-we-image.png"
// import doted from "./images/what-we-bg-shape.svg"
import './homepage.css';
import { orange } from '@mui/material/colors';
import Card from './Card';
import Tadasan from './Tadasan';
import Holisticard from './Holisticard';
import Whychooseus from './Whychooseus';
import Ourbenifits from './Ourbenifits';
import Imotional from './Imotional';
import Howitwork from './Howitwork';
import Ourfrareuers from './Ourfrareuers';
import Marquee from './Marquee';
import Texrmonial from './Texrmonial'
import Latestblog from './Latestblog';
import Lastcards from './Lastcards';
import Footer from './Footer';
const Homepage = () => {
    return (
        <div>
            <div className='container-fluid'>
                <div className="row">
                    <div className="col-lg-12,col-md-12,col-sm-12">
                        <div className="hero-container">
                            <nav className="navbar navbar-expand-lg navbar-dark bg-transparent ">
                                <div className="container ">
                                    <img src="/src/yogweb/images/main_logo.jpeg" alt="" style={{ width: '100%', maxWidth: '200px', height: 'auto' }} />
                                    {/* <a className="navbar-brand" href="#">MySite</a> */}
                                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                                        <span className="navbar-toggler-icon"></span>
                                    </button>
                                    <div className="collapse navbar-collapse" id="navbarNav">
                                        <ul className="navbar-nav ms-auto d-flex gap-3">
                                            <li className="nav-item dropdown">
                                                <a className="nav-link dropdown-toggle text-dark" href="#" id="navbarDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                    Home
                                                </a>
                                                <ul className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                                                    <li><a className="dropdown-item" href="#">Action</a></li>
                                                    <li><a className="dropdown-item" href="#">Another action</a></li>
                                                    <li><a className="dropdown-item" href="#">Something else here</a></li>
                                                </ul>
                                            </li>
                                            <li className="nav-item"><a className="nav-link  text-dark" href="#">About</a></li>
                                            <li className="nav-item"><a className="nav-link  text-dark" href="#">Services</a></li>
                                            {/* <!-- Pages with Dropdown --> */}
                                            <li className="nav-item dropdown">
                                                <a className="nav-link dropdown-toggle text-dark" href="#" role="button" data-bs-toggle="dropdown">
                                                    Pages
                                                </a>
                                                <ul className="dropdown-menu">
                                                    <li><a className="dropdown-item" href="#">Service Details</a></li>
                                                    <li><a className="dropdown-item" href="#">Blog Details</a></li>
                                                    <li><a className="dropdown-item" href="#">Our Team</a></li>
                                                    <li><a className="dropdown-item" href="#">Team Details</a></li>
                                                    <li><a className="dropdown-item" href="#">Pricing Plan</a></li>
                                                    <li><a className="dropdown-item" href="#">Testimonials</a></li>
                                                    <li><a className="dropdown-item" href="#">Image Gallery</a></li>
                                                    <li><a className="dropdown-item" href="#">Video Gallery</a></li>
                                                    <li><a className="dropdown-item" href="#">FAQs</a></li>
                                                    <li><a className="dropdown-item" href="#">404</a></li>

                                                    {/* <!-- Nested Dropdown --> */}
                                                    <li className="dropdown-submenu dropend">
                                                        <a className="dropdown-item dropdown-toggle" href="#">Header Layouts</a>
                                                        <ul className="dropdown-menu">
                                                            <li><a className="dropdown-item" href="#">Header Layout – 1</a></li>
                                                        </ul>
                                                        <ul>
                                                            <li><a className="dropdown-item" href="#">Video Gallery</a></li>
                                                            <li><a className="dropdown-item" href="#">FAQs</a></li>
                                                            <li><a className="dropdown-item" href="#">404</a></li>

                                                        </ul>
                                                    </li>

                                                    {/* <!-- Another Nested Dropdown --> */}
                                                    <li className="dropdown-submenu dropend">
                                                        <a className="dropdown-item dropdown-toggle" href="#">Footer Layouts</a>
                                                        <ul className="dropdown-menu">
                                                            <li><a className="dropdown-item" href="#">Footer Layout – 1</a></li>

                                                        </ul>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="nav-item"><a className="nav-link  text-dark" href="#">Blog</a></li>
                                            <li className="nav-item"><a className="nav-link  text-dark" href="#">Contact Us</a></li>
                                            <li
                                                className="btn"
                                                style={{
                                                    borderRadius: '50%',
                                                    width: '45px',
                                                    height: '45px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'white',
                                                    backgroundColor: 'green',
                                                    fontSize: '20px', // optional: size of the icon
                                                }}
                                            >
                                                <PhoneOutlined />
                                            </li>                                        <li className="nav-item"><a className="nav-link  text-dark" href="#">
                                                761-853-398</a></li>
                                            <li>
                                                <button className="custom-btn">
                                                    Get Started <span className="icon"><ArrowRightOutlined /></span>
                                                </button>
                                            </li>
                                        </ul>

                                    </div>
                                </div>
                            </nav>

                            <div className="hero-content ms-auto">

                                <h1>Welcome to My Website</h1>
                                <p>Your inspiring message here</p>
                            </div>
                        </div>


                    </div>
                </div>

            </div>

          
            <About/>
            {/* <div className="container-fluid">
                <div className="row">
                    <div className="col-lg-6">
                        <div className="row  mt-5 mx-5">
                            <div className="col-lg-6 col-md-6 col-lg-6 d-flex ">
                                <img src={imag} alt="" style={{ width: '18px', height: '25px', marginRight: '12px' }} />
                                <h5 style={{ letterSpacing: '4px' }}>SERVICES</h5>
                            </div>
                        </div>
                        <div className="row mx-5" >
                            <div className="col-lg-10 col-md-10 col-sm-12">
                                <h2 className=' meditation'>Comprehensive yoga and <span>meditation services</span></h2>

                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 ">
                        <div className="row ">
                            <div className="col-lg-12 col-md-12 col-sm-12 mt-5" >
                                <button className="view-services-btn ">
                                    View All Services <span className="icon"><ArrowRightOutlined /></span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row m-5">
                    <div className="col-lg-3">
                        <div className="service-card">
                            <div className='cardicon d-flex'>
                                <div>
                                    <img src={cardd} alt="" style={{ width: '62px', height: '64px', backgroundColor: 'transparent !important', border: 'none' }} />
                                </div>
                                <div className="icon-circle" style={{ marginLeft: '100px' }}>
                                    <span className="arrow">↗</span>
                                </div>
                            </div>
                            <h3 className="title mt-5">Beginner Yoga Classes</h3>
                            <p className="description">
                                Learn foundational poses and techniques yoga journey.
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div className="service-card">
                            <div className='cardicon d-flex'>
                                <div>
                                    <img src={cardd} alt="" style={{ width: '62px', height: '64px', backgroundColor: 'transparent !important', border: 'none' }} />
                                </div>
                                <div className="icon-circle" style={{ marginLeft: '100px' }}>
                                    <span className="arrow">↗</span>
                                </div>
                            </div>
                            <h3 className="title mt-5">Beginner Yoga Classes</h3>
                            <p className="description">
                                Learn foundational poses and techniques yoga journey.
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div className="service-card">
                            <div className='cardicon d-flex'>
                                <div>
                                    <img src={cardd} alt="" style={{ width: '62px', height: '64px', backgroundColor: 'transparent !important', border: 'none' }} />
                                </div>
                                <div className="icon-circle" style={{ marginLeft: '100px' }}>
                                    <span className="arrow">↗</span>
                                </div>
                            </div>
                            <h3 className="title mt-5">Beginner Yoga Classes</h3>
                            <p className="description">
                                Learn foundational poses and techniques yoga journey.
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div className="service-card">
                            <div className='cardicon d-flex'>
                                <div>
                                    <img src={cardd} alt="" style={{ width: '62px', height: '64px', backgroundColor: 'transparent !important', border: 'none' }} />
                                </div>
                                <div className="icon-circle" style={{ marginLeft: '100px' }}>
                                    <span className="arrow">↗</span>
                                </div>
                            </div>
                            <h3 className="title mt-5">Beginner Yoga Classes</h3>
                            <p className="description">
                                Learn foundational poses and techniques yoga journey.
                            </p>
                        </div>
                    </div>

                </div>
            </div> */}
            <Card/>
            <Tadasan/>
            <Holisticard/>
            <Whychooseus/>
            <Ourbenifits/>
            <Imotional/>
            <Howitwork/>
            <Ourfrareuers/>
            <Marquee/>
            <Texrmonial/>
            <Latestblog/>
            <Lastcards/>
            <Footer/>
        </div>
    )
}

export default Homepage
