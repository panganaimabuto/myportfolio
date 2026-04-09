import React from 'react'

function Contact() {
  return (
    <div>

 {/* Start Contact Section */}
<section id="contact" className="ms-contact padding-tb-80 sec-bg">
  <div className="container d-block">
    <div className="section-title">
      <h2>Get in <span>Touch</span></h2>
      <span className="ligh-title">Contact</span>
    </div>
    <div className="row m-b-minus-30px">
      <div className="col-lg-5 col-md-12 m-b-991-20">
        <div className="ms-box">
          <div className="detail">
            <div className="icon"><i className="fa fa-envelope" aria-hidden="true" /></div>
            <div className="info">
              <h3 className="title">Mail &amp; Website</h3>
              <p>
                <i className="fa fa-envelope" aria-hidden="true" /> &nbsp;info@zefcotech.my
              </p>
              <p>
                <i className="fa fa-globe" aria-hidden="true" /> &nbsp; www.zefcotech.my
              </p>
            </div>
          </div>
          <div className="space" />
        </div>
        <div className="ms-box">
          <div className="detail">
            <div className="icon"><i className="fa fa-mobile" aria-hidden="true" /></div>
            <div className="info">
              <h3 className="title">Contact</h3>
              <p>
                <i className="fa fa-mobile" aria-hidden="true" /> &nbsp; (+263)-774369 049
              </p>
            
            </div>
          </div>
          <div className="space" />
        </div>
        <div className="ms-box">
          <div className="detail">
            <div className="icon"><i className="fa fa-map-marker" aria-hidden="true" /></div>
            <div className="info">
              <h3 className="title">Address</h3>
              <p>
                <i className="fa fa-map-marker" aria-hidden="true" /> &nbsp; 19055 Blackway Harare Zimbabwe
              </p>
            </div>
          </div>
          <div className="space" />
        </div>
        {/* /Boxes de Acoes */}
      </div>
      <div className="col-lg-7 col-md-12">
        <form action="https://api.web3forms.com/submit"  name="contactForm" id="contact_form" method="POST" >
         <input type="hidden" name="access_key" value="d2b08cae-671e-4fe6-82b0-60b84694d18f"/>
    <input type="hidden" name="subject" value="New Contact Form Submission"/>
  <input type="checkbox" name="botcheck" className="hidden" style={{display: "none"}}/>

          <div className="form-group">
            <input type="text" className="form-control" name="Name" id="Name"  placeholder="Full Name" required/>
          </div>
          <div className="form-group">
            <input type="email"  name="email" id="email" className="form-control"  placeholder="Email"  required/>
          </div>
          
          <div className="form-group">
            <textarea className="form-control"  name="message" id="message"  rows={4} placeholder="Message" defaultValue={""}  required/>
          </div>
          <button type='submit' id='send_message' value='Send Message' className="ms-learn-more-right"><span className="text">Submit</span></button>
        </form>
      </div>
    </div>
  </div>
</section>
{/* End Contact Section */}





    </div>
  )
}

export default Contact