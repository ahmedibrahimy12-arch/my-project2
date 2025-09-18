import imgHome from '../assets/imghome.png.png'
export default function Home() {
  return (
    <>
   
      
       <section id='home'>
         <div className="container ">
        <div className="row">
          <div className="col-md-12">
            <div className="item44 d-flex align-items-center  justify-content-center text-center">
                <img src={imgHome}  alt="" />     
            </div>
          </div>
          <div className="col">
            <div className="item d-flex align-content-center  justify-content-center text-center ">
                  <h1 className='text-uppercase fs-1 fw-bolder text-white my-4'>start Framework</h1>   
            </div>
            <div className="col">
               <div className="d-flex  text-white align-items-center justify-content-center my-2">
        <div style={{width: "100px", height: "4px", backgroundColor: "white"}}></div>
        <i className="fa-solid fa-star mx-3"></i>
        <div style={{width: "100px", height: "4px", backgroundColor: "white"}}></div>
      </div>

      <p className="fs-7 text-white text-center my-3 ">Graphic - Artist Web Designer - Illustrator</p>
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
                <h3 className=''>LCATION</h3>
                <p>2215 John Daniel Drive</p>
                <p>Clark, MO 65243</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="item3 text-center text-white">
                <h3>AROUND THE WEB</h3>
                <div  className="icons d-flex justify-content-center align-items-center ">
                  <i  className="fa-brands fa-facebook  mx-1 icon"></i>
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
