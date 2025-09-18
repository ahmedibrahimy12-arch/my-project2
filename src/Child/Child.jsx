import React, { useEffect, useState } from 'react'

export default function Child(data) {
  let { id, title, img } = data.imagesData
  let [isOpen, setisClose] = useState(false) 

  useEffect(() => {
    const modal = document.querySelector('#modal');
    if (modal) {
      modal.classList.add('hidden');
    }
    return () => {
      const modal = document.querySelector('#modal');
      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
    };
  }, []);

  const toggleModel = () => {
    setisClose(!isOpen)
  }

  return (
    <div onClick={toggleModel} className="col-md-6 col-lg-4 ">
      <div onClick={() => data.handelImages(id)} className="item position-relative overflow-hidden ">
        <img src={img} className='w-100 rounded-3' alt={title} />
        <div className="layer rounded-3 d-flex justify-content-center align-items-center">
          <i className="text-white fa-solid fa-plus fa-6x"></i>
        </div>
      </div>

      <div>
        {isOpen && (
          <div id="modal" className='viewer'>
            <div id="modalinner">
              <span className="pf-close" id="closeBtn"></span>
              <img id="viewerImg" src="" alt="Selected" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
