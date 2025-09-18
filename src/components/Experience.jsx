import React from "react";
import experience from "./data/experience.json";

const Experience = () => {
  return (
    <div className="container experience" id="experience">
      <h2>EXPERIENCE</h2>
      {experience.map((data) => {
        return (
          <div key={data.id} className="ex-items my-5"
          data-aos="zoom-in-up"
      data-aos-duration="1000"
          >  {/* Key moved to outer element */}
            <div className="left">
              <img src={`/assets/${data.imageSrc}`} alt="" />
            </div>
            <div className="right text-center">
              <h2 style={{color:"#fafafaea"}}>{data.role}</h2>
              <h4>
                <span style={{color:"yellowgreen"}}>
                  {data.startDate} {data.endDate} {data.location}
                </span>
              </h4>
              <h5 style={{color:"#B0BF1A"}}>
                {data.experiences[0]} {data.experiences[1]}
                </h5>
              
              {/* <p style={{color:"#6B8E23"}}>{data.experiences}</p> */}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Experience;