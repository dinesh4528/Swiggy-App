import axios from "axios";

const API_URl='http://localhost:8080/api/foods';

export const fetchFoodList=async ()=>{
    try{
        const response =await axios.get(API_URl);
        return response.data;
        // setFoodList(response.data);

    }catch(error){
        console.log('Error fetching the food details',error);
        throw error;
    }
}
export const fetchFoodDetails=async(id)=>{
        try{
          const response=await  axios.get(API_URl+"/"+id);
          return response.data;
        
        }
        catch(error){
            console.log('Error fetching food list',error);
            throw error;
        }
}
