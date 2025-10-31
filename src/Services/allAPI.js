import commonAPI from "./commonAPI";
import server_url from "./serviceUrl";
// api call for add video details
export const addVideoAPI=async(videoData)=>{
    return await commonAPI("POST",`${server_url}/allVideos`,videoData)
}
// api call for get all videos
 export const getVideoAPI = async() => {
 return await commonAPI("GET",`${server_url}/allvideos`,"")    
 }
//  api call for delete videocard
 export const deleteVideoAPI=async(videoId)=>{
    return await commonAPI("DELETE",`${server_url}/allVideos/${videoId}`,{})
 }
//  api call for add video to history
 
 export const addToHistoryAPI = async (video) => {
  return await commonAPI("POST", `${server_url}/watchHistory`, video);
};
// api call for get watch history into table
 export const getWatchHistoryAPI=async()=>{
   return await commonAPI("GET",`${server_url}/watchHistory`,"")
  }
  // api call for clear watch history
  export const clearWatchHistoryAPI=async(videoId)=>{
    return await commonAPI("DELETE",`${server_url}/watchHistory/${videoId}`,{})
   }
    // api call for add  categories
    export const addCategoryAPI=async(categoryDetails)=>{
      return await commonAPI("POST",`${server_url}/categories`,categoryDetails)

    }
    // api call for get all categories
    export const getAllCategoriesAPI=async()=>{
      return await commonAPI("GET",`${server_url}/categories`,"")
    }
    // api call for delete category
    export const deleteCategoryAPI=async(categoryId)=>{
      return await commonAPI("DELETE",`${server_url}/categories/${categoryId}`,{})
    }
    // api call for getting single category details
    export const getSingleCategoryAPI=async(videoId)=>{
      return await commonAPI("GET",`${server_url}/allVideos/${videoId}`,"")
    }
    // api call for updating category details
    export const updateCategoryAPI=async(categoryId,updatedDetails)=>{
      return await commonAPI("PUT",`${server_url}/categories/${categoryId}`,updatedDetails)
    }
    // api call for get single category
    export const getSingleCategoryDetailsAPI=async(categoryId)=>{
      return await commonAPI("GET",`${server_url}/categories/${categoryId}`,"")
    }

