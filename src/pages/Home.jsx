import React from 'react'

import { Link } from 'react-router-dom'
import View from '../homeComponents/View'

import AddVideo from '../homeComponents/AddVideo'
import Categorise from '../homeComponents/Categorise'
import { useState } from 'react'




function Home() {
  const [addVideoResponse, setAddVideoResponse] = useState("");
  // state lifting for re-rendering the component when a video dragged to category from view and deleted from view
  const [deleteVideoResponseFromCategory, setDeleteVideoResponseFromCategory] = useState("");
  // state lifting for re-rendering the component when a video is dropped to view from category and deleted from category
  const [deleteVideoResponseFromView, setDeleteVideoResponseFromView] = useState("");

  return (
    <>
     <div className="container my-5 d-flex justify-content-between">
      <AddVideo setAddVideoResponse={setAddVideoResponse} />
   
   <Link to={'/history'} className='text-warning text-decoration-none fw-bold'>Watch History</Link>
     </div>
     
     
       <div className="row container my-5 p-5">
         <div className="col-lg-6">
           <h3 className="pacifico-regular" style={{color:'#afb42b'}}>All Videos</h3>
           <View addVideoResponse={addVideoResponse} deleteVideoResponseFromCategory={deleteVideoResponseFromCategory} setDeleteVideoResponseFromView={setDeleteVideoResponseFromView}/>
         </div>
         <div className="col-lg-6">
           <h3 className="pacifico-regular" style={{color:'#afb42b'}}>Categories</h3>
           <Categorise setDeleteVideoResponseFromCategory={setDeleteVideoResponseFromCategory} deleteVideoResponseFromView={deleteVideoResponseFromView}/>
         </div>
       </div>
     
    </>
  )
}

export default Home