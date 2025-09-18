import React from 'react'

export default function About() {
  return (
  <>
   <section id='about2'>
     <div className="container">
      <div className="row">
               <div className="col-md-12">
            <div className="handel">
              <div className="item  d-flex align-self-center  justify-content-center text-center ">
                  <h1 className='text-uppercase  mt-4 fs-1 fw-bolder text-white'>about component</h1>   
            </div>
            <div className="col">
               <div className="d-flex  text-white align-items-center justify-content-center my-3">
        <div style={{width: "100px", height: "4px", backgroundColor: "white"}}></div>
        <i className="fa-solid fa-star mx-3 "></i>
        <div style={{width: "100px", height: "4px", backgroundColor: "white"}}></div>
      </div>
            </div>
            </div>
          </div>
           <div className="col-md-6 ps-5">
       <div className="item d-flex align-content-center justify-content-center">
         <p className="fs-6 text-white  my-4 ">Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
       </div>
        
      </div>
           <div className="col-md-6 pe-5 ">
       <div className="item d-flex align-content-center justify-content-center">
         <p className="fs-6 text-white  my-4 ">Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
       </div>
        
      </div>
      </div>
    </div>
   </section>
    <section id='about'>
        <div className="container ">
          <div className="row">
            <div className="col-md-4">
              <div className="item3 text-center text-white">
                <h3 className=''>LOCATION</h3>
                <p>2215 John Daniel Drive</p>
                <p>Clark, MO 65243</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="item3 text-center text-white">
                <h3>AROUND THE WEB</h3>
                <div  className="icons  ">
                  <i  className="fa-brands fa-facebook mx-1 icon"></i>
                <i  className="fa-brands fa-twitter mx-1 icon"></i>
                <i  className="fa-brands fa-linkedin-in mx-1 icon">
                  </i><i  className="fa-solid fa-globe mx-1 icon"></i>
                  </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="item3 text-center text-white">
                <h3>ABOUT FREELANCER</h3>
                <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
              </div>
            </div>
          </div>
        </div>
       </section>
       <div className='footer text-center text-white  p-4'>Copyright © Your Website 2021</div>
  </>
   
  )
}
