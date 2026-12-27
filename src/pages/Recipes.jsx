import axios from "axios"
import { useEffect } from "react"
import { useParams } from "react-router-dom"
import { useState } from "react"

const Recipes = () => {
   
  const [recipe, setrecipe] = useState([])  
  const {id}=useParams()

  async function RecipesFatch() {
     try{
        const {data}=await axios.get(`https://dummyjson.com/recipes/${id}`)
        console.log(data)
        setrecipe(data)
     }catch(error){
        console.log(`Here is my Problem.....${error}`)
     }
  }
  useEffect(()=>{
   RecipesFatch();
  }, [])
  return (
    <>
      <h1>Welcome the the recipes page ....</h1>
        <div>
             mere id : {id}
        </div>
    </>
  )
}

export default Recipes
