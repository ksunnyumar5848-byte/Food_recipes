import axios from "axios"
import { useEffect } from "react"
import { useState } from "react"
import { useRef } from "react"
import Recipes_card from "../components/Recipes_card"
const Home = () => {
    const formRef = useRef(null)
    const [Recipes, setRecipes] = useState([])
    const [total,setTotal]=useState(0)
    const [loading,setLoading]=useState(true)
    const [searchQueary,SetSearchQueary]=useState("")

    async function fatchRecipes(skipCount, query) {
        try{
        let url = `https://dummyjson.com/recipes?limit=6&skip=${skipCount}`

        if(query){
          url = `https://dummyjson.com/recipes/search?limit=6&skip=${skipCount}&q=${encodeURIComponent(query)}`
    
        }

        const {data}=await  axios.get(url)
        console.log(data)
         setRecipes((pre)=> 
          skipCount===0 ? data.recipes : [...pre, ...data.recipes])
         setTotal(data.total)
        }catch(err){
            console.log(`this is my error bro---> ${err}`)
        }
        setLoading(false)
    }
    useEffect(()=>{
    fatchRecipes(0)
    },[])


  function HandleSearch(e){
      e.preventDefault()

      const form = new FormData(e.target)
      const query = form.get("query").trim()

      SetSearchQueary(query)
      fatchRecipes(0, query)
}

function goHome() {
  formRef.current.reset()   // search box khaali
  SetSearchQueary("")
  fatchRecipes(0)           // saari recipes wapas
}
    if(loading){

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 rounded-full border-4 border-border border-t-accent animate-spin" />
        <span className="absolute inset-0 flex items-center justify-center text-4xl">
          🍳
        </span>
      </div>

      <h2 className="font-serif font-bold text-xl text-text">Food Recipes</h2>
      <p className="text-muted animate-pulse">Recipe loading here ...</p>
    </div>
  )}

  return (
  <>
      <main className="max-w-6xl mx-auto px-4 py-8">
   
      <form ref={formRef} onSubmit={HandleSearch} className="flex gap-2 max-w-md mx-auto mb-8">
              <input
                type="text"
                name="query"
                placeholder="Search recipes..."
                className="flex-1 border border-border rounded px-3 py-2 bg-card text-text outline-none focus:border-accent"
              />
              <button type="submit" className="bg-accent hover:bg-accent-hover text-white rounded px-4 py-2 font-medium">
                Search
              </button>
            </form>

          {searchQueary && (
              <button
                type="button"
                onClick={goHome}
                className="mb-6 text-accent font-medium hover:underline"
              >
                ← Back to Home
              </button>  
)}

  {Recipes.length === 0 ? (
  <h2 className="text-center font-serif font-bold text-2xl text-text py-12">
    Not Found 😕
  </h2>
) : (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {Recipes.map((recipe) => (
      <Recipes_card key={recipe.id} recipes={recipe} />
    ))}
  </div>
)}


      { 
        Recipes.length<total &&   <div className="text-center mt-8">
        <button
          type="button"
          onClick={()=>fatchRecipes(Recipes.length,searchQueary)}
          className="bg-accent hover:bg-accent-hover text-white rounded px-6 py-2 font-medium"
        >
          Load More
        </button>
      </div>
      }

      </main>
  </>
  )
}

export default Home
