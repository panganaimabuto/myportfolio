import React from "react";

const About = () => {
  return (
    <section id="about" className="ms-about padding-tb-80 sec-bg">
      <div className="container">
        <div className="row">
          
          <div className="section-title">
            <h2>
              About<span> Me</span>
            </h2>
            <span className="ligh-title">About</span>
          </div>

          {/* Left Side */}
          <div className="col-lg-6">
            <div className="ms-about-detail m-b-991">
              <h4>Creativity bleeds from the pen of inspiration.</h4>

              <p className="ms-text">
                I am your client Consultant having <b>8+ years</b> of experience
                in this field provides complete range of marketing materials and
                clienting solution to any industry as well as corporate clients
                maintaining their reputation and increasing the client awareness
                using PR & other print media & online marketing activities.
              </p>

              <p className="ms-text">
               Transforming your vision into a dynamic web experience through meticulously crafted designs, intuitive user interfaces, and robust functionality.
              </p>

              <div className="ms-about-info">
                <ul className="m-r-30">
                  <li>
                    <span className="title">Full Name<b>:</b></span> Mabuto Panganai
                  </li>
                  <li>
                    <span className="title">Age<b>:</b></span> 30 Years
                  </li>
                  <li>
                    <span className="title">Language<b>:</b></span> English, Shona
                  </li>
                  <li>
                    <span className="title">Phone No<b>:</b></span> +263 774 369 049
                  </li>
                  <li>
                    <span className="title">Email<b>:</b></span> mabutoworks@gmail.com
                  </li>
                  <li>
                    <span className="title">Address<b>:</b></span>
                    <span>
                      19055 Blackway Harare Zimbabwe
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="col-lg-6">
            <div className="ms-skill-progress">
              <div className="row m-b-minus-30px">

                {[
                  { skill: "React js", progress: 87 },
                  { skill: "Figma", progress: 80 },
                  { skill: "PHP", progress: 95 },
                  { skill: "Javascript", progress: 70 },
                   { skill: "Adobe Xd", progress: 95 },
                  { skill: "Next js", progress: 65 },
                ].map((item, index) => (
                  <div className="col-md-6" key={index}>
                    <div className="ms-box">
                      <svg
                        className={`progress noselect ${
                          item.skill === "PHP" ? "active" : ""
                        }`}
                        data-progress={item.progress}
                        viewBox="0 0 80 80"
                      >
                        <path
                          className="track"
                          d="M5,40a35,35 0 1,0 70,0a35,35 0 1,0 -70,0"
                        />
                        <path
                          className="fill"
                          d="M5,40a35,35 0 1,0 70,0a35,35 0 1,0 -70,0"
                        />
                        <text className="value" x="50%" y="58%">
                          {item.progress}%
                        </text>
                      </svg>

                      <h3>{item.skill}</h3>
                    
                    </div>
                  </div>
                ))}

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;