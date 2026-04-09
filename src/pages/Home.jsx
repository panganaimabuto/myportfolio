import React from 'react'

import About from '../components/About'
import Portfolio from '../components/Portfolio'

import Sidebar from '../components/Sidebar'
import Experience from '../components/Experience'
import Contact from '../components/Contact'

import fter from '../components/fter'

function Home() {
  return (
    <div>

{/* Hero Start */}
<section id="home" className="ms-hero margin-b-50">
  <div className="ms-diamond-1" />
  <div className="ms-diamond-2" />
  <div className="ms-diamond-3" />
  <div className="ms-diamond-4" />
  <div className="ms-diamond-5" />
  <div className="ms-diamond-6" />
  <div className="container">
    <div className="hero-content">
      <div className="hero-item static">
        <div className="ms-hero-detail">
          <h2 className="ms-hero-title title-right-overflow"><span>Hello, <br /> I am<br /> <span className="name">&nbsp;Mabuto Panganai</span></span>
          </h2>
          <p className="ms-hero-detail">My journey into web design and development started with a love for both art and technology, which led me to pursue a career where I could blend these interests seamlessly.</p>
          <a href="assets/img/portfolio/Panganai mabuto resume.pdf" target="_blank" className="ms-learn-more-right">
            <span className="text">Download CV</span>
          </a>
        </div>
        <div className="ms-hero-img">
          <div className="ms-card" data-tilt>
            <img src="assets/img/hero/my-img.png" alt="vasantbhai" />
          </div>
        </div>
        <div className="ms-hero-name">
          <h3><span>Web Developer</span></h3>
        </div>
      </div>
      <div className="art" />
    </div>
  </div>
  <div className="scroll-next" data-scroll="about">
    <div className="ms-container">
      <span className="menu">
        <span className="text" />
        <span className="circle" />
      </span>
    </div>
  </div>
</section>
{/* Hero End */}




<About/>

<Experience/>

  {/* Start service section */}
<section id="service" className="ms-service padding-tb-80 sec-bg">
  <div className="container">
    <div className="section-title d-none">
      <h2>My<span> service</span></h2>
      <span className="ligh-title">service</span>
    </div>
    <div className="row service-box m-tb-minus-15px">
      <div className="col-lg-3 col-md-6 col-xs-12">
        <div className="flipper">
          <div className="main-box">
            <div className="box-front height-300 white-bg">
              <div className="content-wrap">
                <div className="icon">
                  <img className="icofont icofont-headphone-alt font-40px dark-color svg_img" src="assets/img/service/1.svg" alt="Graphics Design" />
                </div>
                <h3>Graphics Design</h3>
                <p>Develop the Visual Identity of Your Business</p>
              </div>
            </div>
            <div className="box-back height-300 gradient-bg">
              <div className="content-wrap">
                <h3>Graphics Design</h3>
                <p>Develop the Visual Identity of Your Business</p>
                <a href="#" className="btn">Read more</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-3 col-md-6 col-xs-12">
        <div className="flipper">
          <div className="main-box">
            <div className="box-front height-300 white-bg">
              <div className="content-wrap">
                <div className="icon">
                  <img className="icofont icofont-headphone-alt font-40px dark-color svg_img" src="assets/img/service/2.svg" alt="web design" />
                </div>
                <h3>Web Design</h3>
                <p>Connect With Your Users, Not Just Your Business.</p>
              </div>
            </div>
            <div className="box-back height-300 gradient-bg">
              <div className="content-wrap">
                <h3>Web Design</h3>
                <p>Connect With Your Users, Not Just Your Business.</p>
                <a href="#" className="btn">Read more</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-3 col-md-6 col-xs-12">
        <div className="flipper">
          <div className="main-box">
            <div className="box-front height-300 white-bg">
              <div className="content-wrap">
                <div className="icon">
                  <img className="icofont icofont-headphone-alt font-40px dark-color svg_img" src="assets/img/service/3.svg" alt="development" />
                </div>
                <h3>Development</h3>
                <p>We Develop the Visual Identity of Your Business.</p>
              </div>
            </div>
            <div className="box-back height-300 gradient-bg">
              <div className="content-wrap">
                <h3>Development</h3>
                <p>We Develop the Visual Identity of Your Business.</p>
                <a href="#" className="btn">Read more</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-3 col-md-6 col-xs-12">
        <div className="flipper">
          <div className="main-box">
            <div className="box-front height-300 white-bg">
              <div className="content-wrap">
                <div className="icon">
                  <img className="icofont icofont-headphone-alt font-40px dark-color svg_img" src="assets/img/service/4.svg" alt="seo friendly" />
                </div>
                <h3>Seo Friendly</h3>
                <p>Taking your site at the top of Google's ranking.</p>
              </div>
            </div>
            <div className="box-back height-300 gradient-bg">
              <div className="content-wrap">
                <h3>Seo Friendly</h3>
                <p>Taking your site at the top of Google's ranking.</p>
                <a href="#" className="btn">Read more</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
{/* End service section */}

<Portfolio />
{/* Start Counter Section */}
<section id="counters" className="ms-counter padding-tb-80 sec-bg">
  <div className="container">
    <div className="section-title d-none">
      <h2>My <span>Achievements</span></h2>
      <span className="ligh-title">Achievements</span>
    </div>
    <div className="row achive m-tb-minus-12px" id="counter">
      <div className="col-lg-3 col-md-6">
        <div className="count-block" data-tilt>
          <h3><span className="counter counter-value" data-count={156}>156</span>+</h3>
          <p>Clients</p>
        </div>
      </div>
      <div className="col-lg-3 col-md-6">
        <div className="count-block" data-tilt>
          <h3><span className="counter counter-value" data-count={394}>394</span>+</h3>
          <p>Projects</p>
        </div>
      </div>
      <div className="col-lg-3 col-md-6">
        <div className="count-block" data-tilt>
          <h3 className="active-num"><span className="counter counter-value" data-count={37}>37</span>+</h3>
          <p>Countries</p>
        </div>
      </div>
      <div className="col-lg-3 col-md-6">
        <div className="count-block" data-tilt>
          <h3><span className="counter counter-value" data-count={21}>21</span>+</h3>
          <p>Awords</p>
        </div>
      </div>
    </div>
  </div>
</section>
{/* End Counter Section */}


 <Contact/>


<div>
  {/* Whatsapp */}
  <div className="ms-style ms-right-bottom">
    {/* Start Floating Panel Container */}
    <div className="ms-panel">
      {/* Panel Header */}
      <div className="ms-header">
        <strong>Need Help?</strong>
        <p>Chat with us on WhatsApp</p>
      </div>
      {/* Panel Content */}
      <div className="ms-body">
        <ul>
          {/* Start Single Contact List */}
          <li>
            <a className="ms-list" data-number={263774369049} data-message="I want a Website... ">
              <div className="d-flex bd-highlight">
                {/* Profile Picture */}
                <div className="ms-img-cont">
                  <img src="assets/img/chat/profile_02.jpg" className="ms-user-img" alt="Profile image" />
                  <span className="ms-status-icon" />
                </div>
                {/* Display Name & Last Seen */}
                <div className="ms-user-info">
                  <span>Mabuto Assistant</span>
                  <p>Mabuto left 7 mins ago</p>
                </div>
              </div>
            </a>
          </li>
          {/*/ End Single Contact List */}
          {/* Start Single Contact List */}
          <li>
            <a className="ms-list" data-number={263774369049} data-message="I want a Website... ">
              <div className="d-flex bd-highlight">
                {/* Profile Picture */}
                <div className="ms-img-cont">
                  <img src="assets/img/chat/profile_01.jpg" className="ms-user-img" alt="Profile image" />
                  <span className="ms-status-icon ms-online" />
                </div>
                {/* Display Name & Last Seen */}
                <div className="ms-user-info">
                  <span>Mabuto</span>
                  <p>Mabuto is online</p>
                </div>
              </div>
            </a>
          </li>
          {/*/ End Single Contact List */}
        </ul>
      </div>
    </div>
    {/*/ End Floating Panel Container */}
    {/* Start Right Floating Button*/}
    <div className="ms-right-bottom">
      <div className="ms-box">
        <div className="ms-button rotateBackward">
          <i className="fa fa-whatsapp" />
        </div>
      </div>
    </div>
    {/*/ End Right Floating Button*/}
  </div>
  {/* Whatsapp end */}
  {/* Back to top */}
  <div className="progress-wrap">
    <i className="fa fa-arrow-up" aria-hidden="true" />
    <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
      <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
    </svg>
  </div>
</div>
{/* Start Footer */}
<footer className="margin-t-80">
  <div className="container">
    <div className="ms-footer-detail">
      <div className="ms-copy">
        Copyright © <a className="site-name" href="index.html">ZefcoTech</a> all rights reserved. Powered by
       ZefcoTech  </div>
      <div className="ms-social">
    
      </div>
    </div>
  </div>
</footer>
{/* End Footer */}

    </div>
  )
}

export default Home