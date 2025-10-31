import React, { useState } from 'react'
import { Card, Modal } from 'react-bootstrap'
import { addToHistoryAPI, deleteVideoAPI } from '../Services/allAPI';








function VideoCard({ videoDetails, setDeleteVideoResponse,insideCategory }) {

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = async () => {

    const { caption, youtubeUrl } = videoDetails;
    // Get current date and time
    const localTime = new Date();
    const formattedTime = localTime.toLocaleString();
    console.log(formattedTime);
    // create an object with video details and current time
    const historyData = { caption, youtubeUrl, formattedTime }
    console.log(historyData);

    try {
      // call api to add videodetails to Watch history
      const result2 = await addToHistoryAPI(historyData)
      console.log(result2);


    } catch (error) {
      console.log(error);

    }

    // finally open the modal
    setShow(true);
  }




  // function to delete video card
  const deleteVideo = async (videoId) => {

    try {

      const result = await deleteVideoAPI(videoId)
      console.log(result);
      if (result.status >= 200 && result.status < 300) {
        setDeleteVideoResponse(result.data)
      }


    }
    catch (error) {
      console.log(error);


    }
  }
// define function to handle drag start event
 const dragVideoStarted=(e,videoId)=>{
  console.log(`onDrag started with video id : ${videoId}`);
  e.dataTransfer.setData("videoId",videoId)
  
 }





  return (
    <>
      <Card draggable={true} onDragStart={(e)=>dragVideoStarted(e,videoDetails?.id)} className='mb-5'>
        <Card.Img onClick={handleShow} style={{ height: '170px' }} variant="top" src={videoDetails?.imageUrl} />
        <Card.Body>
          <Card.Title className='d-flex justify-content-center align-items-center'>
            <p className='ms-2'>{videoDetails?.caption}</p>
          {
            !insideCategory &&
             <button onClick={() => deleteVideo(videoDetails?.id)} className='btn '><i className="fa-solid fa-trash " style={{ color: 'red', fontSize: '20px' }}></i></button>
          }
          </Card.Title>


        </Card.Body>
      </Card>

      {/* modal */}
      <Modal show={show} onHide={handleClose} size='lg'>
        <Modal.Header closeButton>
          <Modal.Title>{videoDetails?.caption}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <iframe width="760" height="479" src={`${videoDetails?.youtubeUrl}?autoplay=1`} title="Peythozhinja Mazhayil Official 4k Video | Dana Razik |  Safeer Cheemadan | Rijisha Balakrishnan" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </Modal.Body>

      </Modal>


    </>
  )
}

export default VideoCard