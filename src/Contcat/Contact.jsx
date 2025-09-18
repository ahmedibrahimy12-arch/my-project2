import React from 'react'
import { useForm } from 'react-hook-form'


export default function Contact() {
  let {handleSubmit,register} = useForm()
  function handelval(value){
    return value
  }
  return (
  <>
   <section id='contact'>
     <div className='container'>
      <div className="row">
        <div className="col">
          <div className="item">
            <h1 className='text-uppercase mb-3 fs-1 fw-bolder text-center my-4' > conatct section</h1>
       </div>
        <div className="col">
               <div className="d-flex  text-white align-items-center justify-content-center my-3 lines line">
        <div style={{width: "80px", height: "4px", backgroundColor: "black"}}></div>
        <i className="fa-solid fa-star mx-3 star"></i>
        <div style={{width: "80px", height: "4px", backgroundColor: "black"}}></div>
      </div>
       <form onSubmit={handleSubmit(handelval)} className="w-100 p-3 mx-auto mt-5 ng-valid ng-dirty ng-submitted ng-touched ">

<div className="item  d-flex align-items-center justify-content-center my-3  ">
  <div className="col-md-6">
  <label htmlFor="userName" className="position-relative top-0 __top"></label>
    <input {...register("userName")} type="text" id='userName' className="form-control border-0 border-bottom py-3 position-relative ng-valid ng-dirty ng-touched" placeholder="userName" />

  </div>
       
</div>

  <div className="item-form  d-flex align-content-center justify-content-center my-3  ">
<div className="col-md-6">
  <label htmlFor="userAge" className="position-relative top-0 __top"></label>
    <input {...register("userAge")} type="number" id='userAge' className="form-control border-0 border-bottom py-3 position-relative ng-untouched ng-pristine ng-valid " placeholder="userAge" />
</div>
         
</div>

  <div className="item-form  d-flex align-content-center justify-content-center my-3 ">
<div className="col-md-6">
 <label htmlFor="userEmail" className="position-relative top-0 __top"></label>
    <input {...register("userEmail")} type="email" id='userEmail' className="form-control border-0 border-bottom py-3 position-relative ng-untouched ng-pristine ng-valid " placeholder="userEmail" />
 
</div>
        
</div>

  <div className="item-form  d-flex align-content-center justify-content-center my-3 ">
<div className="col-md-6">
           <label htmlFor="userPassword" className="position-relative top-0 __top"></label>
    <input {...register("userPassword")} type="password" id='userPassword' className="form-control border-0 border-bottom py-3 position-relative ng-untouched ng-pristine ng-valid " placeholder="userPassword" />
</div>

</div> 
  <div className="item d-flex align-content-center justify-content-center">
     <button type='submit' className="btn mt-4 text-white"> send Message </button>
  </div>

     </form>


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
                <div  className="icons d-flex justify-content-center align-items-center ">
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
