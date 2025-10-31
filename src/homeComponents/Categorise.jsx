import React, { useEffect, useState } from 'react'
import { FloatingLabel } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import { addCategoryAPI, deleteCategoryAPI, deleteVideoAPI, getAllCategoriesAPI, getSingleCategoryAPI, updateCategoryAPI } from '../Services/allAPI'
import VideoCard from './VideoCard'

function Categorise({setDeleteVideoResponseFromCategory,deleteVideoResponseFromView}) {
  // state to hold category name
  const [categoryName,setCategoryName]=useState("")
  console.log(categoryName);
  // state to hold get all categories response
  const [allcategories,setAllCategories]=useState([])
  console.log(allcategories);
  
  

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  // useEffect to get all categories on component load
  useEffect(()=>{
    getAllCategories()
  },[deleteVideoResponseFromView])
  // function to add category
  const addCategory=async()=>{
    try {
      const result=await addCategoryAPI({categoryName,categoryVideos:[]})
      console.log(result.data);
      handleClose()
      getAllCategories()
      
    }
       catch (error) {
      console.log(error);
      
    }
       }
      //  function to get all categories
      const getAllCategories=async()=>{
        try {
          const result =await getAllCategoriesAPI()
          setAllCategories(result.data)
      }
      catch (error) {
        console.log(error);
      }
    }
    // function to delete category
    const deleteCategory=async(categoryId)=>{
      try {
        const result=await deleteCategoryAPI(categoryId)
        await getAllCategories()
      }
      catch (error) {
        console.log(error);
      }
    }

    // function to handle drop video event
    const dropVideo=async(e,categoryId)=>{
      const videoId=e.dataTransfer.getData("videoId")
    console.log(`video draged with the id ${videoId} to category id : ${categoryId}`);

    try {
      // get single video details
      const {data}=await getSingleCategoryAPI(videoId)
      console.log(data);
      // update category with video details
      const selectedCategory=allcategories.find(category=>category.id==categoryId)
      selectedCategory.categoryVideos.push(data)
      console.log(selectedCategory);
      // call update category api
      await updateCategoryAPI(categoryId,selectedCategory)
      getAllCategories()
      // 9/12/2024 46;59
      const response=await deleteVideoAPI(videoId)
      setDeleteVideoResponseFromCategory(response.data)
      

      }
      catch (error) {
      console.log(error);
    }
  }
      // function to handle drag over event
      const dragOverCategory=(e)=>{
        e.preventDefault()
      }
      // function to handle video drag started event from category
      const videoDragStarted=(e,videoDetails,categoryId)=>{
        console.log( "drage starter  ",videoDetails,categoryId);
        // combine video id and category id to identify the video being dragged
        const sharedData={videoDetails,categoryId}
        // pass the combined data to dataTransfer object
        e.dataTransfer.setData("sharedData",JSON.stringify(sharedData))
        

      }
    

  return (
    <>
     <div className="d-flex justify-content-arount">
      <h3 className='text-info'>All categories</h3>
      <button onClick={handleShow} className=' btn btn-warning fw-bold  rounded-circle'>+</button>
      {/* display categories */}
      
     
     

    </div>

    {
      allcategories?.length>0 ?(
        allcategories.map(category=>(
          <div droppable={true} onDrop={(e)=>dropVideo(e,category?.id)} onDragOver={(e)=>dragOverCategory(e)} className='d-flex flex-column border border-3 rounded border-white p-2 mt-5'>
          <div className='d-flex justify-content-between'>
            <h5 className='text-white'>{category.categoryName}</h5>
          <button onClick={()=>deleteCategory(category.id)} className='btn'>
            
            <i className="fa-solid fa-trash text-danger"></i>
          </button>
          </div>
          {/* design for display categories */}
          <div className='row mt-2'>
            {
              category?.categoryVideos?.length>0 &&
              category?.categoryVideos?.map(video=>(
                <div draggable={true} onDragStart={(e)=>videoDragStarted(e,video,category.id)} key={video?.id} className='col-lg-6'>
                  <VideoCard videoDetails={video} insideCategory={true}/>

            </div>

              ))
            }

          </div>
          </div>
        )
      )
        
      ): 
      <div className='text-danger fw-bold mt-3'>
         <h4 className='text-danger mt-5'>No categories found , please add categories</h4>
      </div>
      
      
    }

     {/* modal */}
     <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title className='text-warning'>Category Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className='border border-info p-3 rounded-3'>
            {/* category name */}
            <FloatingLabel controlId="Category" label="category" className="mb-3"
            >
              <Form.Control onChange={(e)=>setCategoryName(e.target.value)} type="text" placeholder="Category Name" />
            </FloatingLabel>
           

          </div>

        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={addCategory} variant="primary">Add</Button>
        </Modal.Footer>
      </Modal>
  
    </>
   
  )
}

export default Categorise