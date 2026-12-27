import axios from "axios"
import { useEffect } from "react"
import { useState } from "react"

const Home = () => {
   

    const [Recipes, setRecipes] = useState([])

    async function fatchRecipes() {
        try{
           
        const {data}=await  axios.get('https://dummyjson.com/recipes')
        setRecipes(data.recipes)
        console.log(data)
        }catch(err){
            console.log(`this is my error bro---> ${err}`)
        }
    }
    useEffect(()=>{
    fatchRecipes()
    },[])

  return (
  <>
      <main className="max-w-6xl mx-auto px-4 py-8">
   
      <form className="flex gap-2 max-w-md mx-auto mb-8">
            <input
            type="text"
            placeholder="Search recipes..."
            className="flex-1 border border-border rounded px-3 py-2 bg-card text-text outline-none focus:border-accent"
            />
            <button type="button" className="bg-accent hover:bg-accent-hover text-white rounded px-4 py-2 font-medium">
            Search
            </button>

      </form>

     <div>
        
     </div>

       <div className="text-center mt-8">
        <button
          type="button"
          className="bg-accent hover:bg-accent-hover text-white rounded px-6 py-2 font-medium"
        >
          Load More
        </button>
      </div>

      </main>
  </>
  )
}

export default Home
