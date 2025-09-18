import React from 'react'
import project from "./data/projects.json"
const Project = () => {
  return (
    <>
    <div className="container project my-3" id='project'>
      <h2>PROJECT</h2>
      <div className="row d-flex justify-content-center align-content-center wrap">
{project.map((data)=>(
  
  <div key={data.key} className='my-5 col-sm-6 col-md-4 col-lg-3 '
   data-aos="flip-right"
      data-aos-duration="1000"
  >
    <div className="card" style={{width:"100%",backgroundColor:"gray"}}>
      <div className="img d-flex justify-content-center align-content-center p-3">
        <img src={data.imageSrc} className="card-img-top" alt={data.title}
        style={{width:"100%",height:"200px", border:"2px solid yellow", borderRadius:"10px"}}/>
      </div>
  
  <div className="card-body text-center">
    <h5 className="card-title">{data.title}</h5>
    <p className="card-text">{data.description}</p>
    <a href={data.demo} className="btn btn-primary mx-3">Demo</a>
    <a href={data.source} className="btn btn-warning">Code</a>
  </div>
</div>
  </div>
  
))}
      </div>
    </div>
    </>
  )
}

export default Project