import React, { useState } from 'react'
import { Modal, Button, Form, FloatingLabel } from 'react-bootstrap'
import { Await } from 'react-router-dom';
import { toast } from 'react-toastify';
import { addVideoAPI } from '../Services/allAPI';

  



function AddVideo({setAddVideoResponse}) {

  // state to hold video details to upload
  const[videoDetails,setVideoDetails]=useState({caption:"",imageUrl:"",youtubeUrl:""
  })
  
  console.log(videoDetails);
  // state to handle invalid url
  const[isInvalidUrl,setIsInvalidUrl]=useState(false)
  

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  // function to convert youtube url to embed url
const getEmbedUrl=(url)=>{
   if(url.includes('v=')){
     const videoId=url.split('v=')[1].slice(0,11)
     console.log(videoId);
     setVideoDetails({...videoDetails,youtubeUrl:`https://www.youtube.com/embed/${videoId}`})
   setIsInvalidUrl(false)

}
else{
  setIsInvalidUrl(true)
  setVideoDetails({...videoDetails,youtubeUrl:""})
}

  }
  // function to upload data to server  

  const uploadData=async()=>{
    const{caption,imageUrl,youtubeUrl}=videoDetails
    if(caption&&imageUrl&&youtubeUrl){
     try {
       const result=await addVideoAPI(videoDetails)
       if(result.status>=200 && result.status<300){
        setAddVideoResponse(result.data)
        handleClose()
        toast.success(`${result.data.caption} added successfully`)
       }
       
     } catch (error) {
      console.log(error);
     
      
     }
      
    }
    else{
      toast.warning('please enter the field completely')
    }
  }



  return (
    <div>
      <div className='d-flex align-items-center'>
        <h4 className='text-warning fw-bold fs-5'>
          Upload new Videos
          <Button
            className='btn btn-warning ms-3 rounded-circle'
            onClick={handleShow}
          >
            +
          </Button>
        </h4>
      </div>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Video</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>please fill the following details</p>
          <div className='border border-info p-3 rounded-3'>
            {/* caption */}
            <FloatingLabel controlId="Caption" label="caption" className="mb-3"
            >
              <Form.Control onChange={e=>setVideoDetails({...videoDetails,caption :e.target.value })}  type="text" placeholder="Caption" />
            </FloatingLabel>
            {/* imageUrl */}
            <FloatingLabel onChange={e=>setVideoDetails({...videoDetails,imageUrl:e.target.value })}  controlId="image" label="Image Url" className="mb-3">
              <Form.Control type="text" placeholder="Image Url"
                
              />
            </FloatingLabel>
            {/* youtubeUrl */}
            <FloatingLabel controlId="url" label="youtube Url" className="mb-3"
            >
              <Form.Control onChange={e=>getEmbedUrl(e.target.value)}  type="text" placeholder="youtube Url" />
            </FloatingLabel>
            {/* conditional rendering */}
            {
              isInvalidUrl&&
              <div>
                <p className='text-danger'>Please enter a valid youtube url</p>
              </div>
            }
            
          </div>

        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={uploadData}  variant="warning" type="submit">
            Upload
          </Button>

        </Modal.Footer>
      </Modal>
    </div>
  )
}


export default AddVideo