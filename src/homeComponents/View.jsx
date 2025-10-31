import React, { useEffect, useState } from 'react'
import { Row, Col } from 'react-bootstrap'
import VideoCard from './VideoCard'
import { addVideoAPI, getSingleCategoryDetailsAPI, getVideoAPI, updateCategoryAPI } from '../Services/allAPI'






function View({addVideoResponse,deleteVideoResponseFromCategory,setDeleteVideoResponseFromView}) {
  // 1.create a state to store feteched videodetails
  const [allVideos, setAllVideos]=useState([])
  console.log(allVideos);
  // state lifting for re-rendering the component when a new video is deleted
  const [deleteVideoResponse, setDeleteVideoResponse]=useState("");
  

  // 3. call 2 in useEffect
  useEffect(()=>{
    getAllVideos()
  },[addVideoResponse,deleteVideoResponse,deleteVideoResponseFromCategory])
  // 2.create a function to fetch all video details 
  const getAllVideos=async()=>{
   try {
     const result=await getVideoAPI()
    if (result.status>=200 && result.status<300){
      setAllVideos(result.data)
    }
    
   } catch (error) {
    console.log(error);
    
    
   }
    
  }
  // function to  prevent default behaviour of dragover event on video view area
  const dragOverCategory=(e)=>{
e.preventDefault()
  }
  // function to handle drop event of video on video view area
  const dropCategoryVideo=async(e)=>{
    const {videoDetails,categoryId}=JSON.parse(e.dataTransfer.getData("sharedData"))
    console.log("dropped video details ",videoDetails);
    console.log("dropped from category id ",categoryId);
    // call api to update the category id of the dropped video
      try {
      //   const {data}=await getSingleCategoryDetailsAPI(categoryId)
      // console.log(data);
      const result = await getSingleCategoryDetailsAPI(categoryId);
       console.log('API result:', result);


      // remove the video from the category videos array  categoryVideos
       
      const categoryData=result.data
      const updatedCategoryVideos=categoryData.categoryVideos.filter(video=>video.id!==videoDetails.id)
       console.log(updatedCategoryVideos);
      //state lifting:  update the state to re-render the category component(to remove the video from category view)
       setDeleteVideoResponseFromView(updatedCategoryVideos)
      //  data for updating category
      const {id,categoryName}=categoryData
      // call api to update category details
      const response=await updateCategoryAPI(categoryId,{id,categoryName,categoryVideos:updatedCategoryVideos})
      console.log(response.data);
      const res=await addVideoAPI(videoDetails)
      getAllVideos()

      

        
      } catch (error) {
        console.log(error);
        
      }
      
    }
 

  return (
    <>
      <Row droppable={true} onDragOver={(e)=>{dragOverCategory(e)}} onDrop={(e)=>dropCategoryVideo(e)}>
        {/* optional chaining operator */}
        {
          allVideos?.length>0 ?
          allVideos.map((video)=>(
            <Col key={video?.id} lg={4} md={4} sm={6} xs={12} > 
        <VideoCard videoDetails={video} setDeleteVideoResponse={setDeleteVideoResponse}/>
        </Col>
          )) :
        <div className='text-center mt-5' >
          <h1>No videos found</h1>
        </div>
        }
      </Row>
    </>
  )
}

export default View