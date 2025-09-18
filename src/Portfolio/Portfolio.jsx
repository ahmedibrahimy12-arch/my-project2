import React, { useEffect, useState } from 'react'
import imgPortfolio1 from '../assets/poert1.png'
import imgPortfolio2 from '../assets/port2.png'
import imgPortfolio3 from '../assets/port3.png'
import Child from '../Child/Child'
export default function Portfolio() {
  let [images , setImages ] =useState([
  {id:1,title:'project one',img:imgPortfolio1},
  {id:2,title:'project two',img:imgPortfolio2},
  {id:3,title:'project three',img:imgPortfolio3},
  {id:4,title:'project four',img:imgPortfolio1},
  {id:5,title:'project five',img:imgPortfolio2},
  {id:6,title:'project six',img:imgPortfolio3},
])

function handelImages(id){
  
  
  let newImages = structuredClone(images)
  newImages =newImages.filter((el)=>{
    return el.id == id 
  })
 
  
}
  return (
    <div>
        <section id='Portfolio' className='mb-5'>
            <div className="container">
                <div className="row">
                    <div className="col">
                        <div className="item">
                             <h1 className='text-uppercase mb-3 fs-1 fw-bolder text-center my-4' >portfolio component</h1>
                              <div className="d-flex  text-white align-items-center justify-content-center my-3 lines line">
        <div style={{width: "80px", height: "4px", backgroundColor: "black"}}></div>
        <i className="fa-solid fa-star mx-3 star"></i>
        <div style={{width: "80px", height: "4px", backgroundColor: "black"}}></div>
      </div>
                        </div>
                    </div>
                   
                </div>
                 <div className="row g-5  py-3">
                  {
                    images.map((e)=>{
                      return <Child handelImages={handelImages} imagesData = {e}/>
                    })
                  }
                 </div>
              
            </div>
           
           
        </section>
         <section id='about'>
        <div className="container">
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
                <div  className="icons">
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
    </div>
  )
}
