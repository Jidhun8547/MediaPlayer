import React from 'react'
import { Link } from 'react-router-dom'
import { clearWatchHistoryAPI, getWatchHistoryAPI } from '../Services/allAPI'
import { useState } from 'react'
import { useEffect } from 'react'





function History() {
  // create a state to hold watch history data
  const [watchHistory, setWatchHistory]=useState([])
  console.log(watchHistory);
  // useEffect to fetch watch history data on component mount
  useEffect(()=>{
    fetchWatchHistory()
  },[])
  

  // function to fetch watch history data from server
  const fetchWatchHistory=async()=>{

    try {
      const result= await getWatchHistoryAPI()
      setWatchHistory(result.data)
      
      
    } catch (error) {
      console.log(error);
      
    }
  }
  // function to clear watch history
  const clearWatchHistory=async(videoId)=>{
    try {
       await clearWatchHistoryAPI(videoId)
    fetchWatchHistory()
      
    } catch (error) {
      console.log(error);
      
    }
  }


  

  return (
    <div className='container '>
      <div className="d-flex justify-content-between ">
      <h3 className="pacifico-regular my-5" style={{color:'#afb42b'}}>Watch History</h3>
      <Link to={'/'} className='text-info fw-bold text-decoration-none fs-5'>Back to <i className="fa-solid fa-house"></i></Link>
      </div>
      {/* table */}
      {/* DISPLAY HISTORY ON TABLE */}
      {
        watchHistory?.length>0 ? (
          <table className="table table-hover">
        <thead>
          <tr>
            <th>#</th>
            <th>Caption</th>
            <th>Link</th>
            <th>Date</th>
            <th>...</th>
          </tr>
        </thead>

        <tbody>
          {
            watchHistory.map(element=>(
              
                <tr key={element?.id}>
            <td>{element?.id}</td>
            <td>{element?.caption}</td>
            <td><a href={element?.youtubeUrl} target="-blank" rel="noopener noreferrer">{element?.youtubeUrl}</a></td>
            <td>{element?.formattedTime}</td>
            <td><button onClick={()=>clearWatchHistory(element?.id)} className='btn '><i className="fa-solid fa-trash " style={{color:'red', fontSize:'20px'}}></i></button></td>
          </tr>

              

            )


            )
          }

        </tbody>
      </table>

        ):(
        <h4 className='text-center mt-5'>No Watch History Available</h4>)
        }

  
    </div>
  )
}

export default History