
import './App.css'
import Navbar from './components/Navbar'
import {Routes,Route} from "react-router-dom"
import Home from './pages/Home'
import Notfound from './pages/Notfound'
import Recipes from './pages/Recipes'
function App() {
  return (
  <> 
    <div className='min-h-screen bg-background text-text font-sans'>
       <Navbar/>
      <Routes>
         <Route path='/' element={<Home/>}/>
         <Route path='/recipes/:id' element={<Recipes/>}/>
         <Route path='*' element={<Notfound/>}/>
      </Routes> 
    </div>
  
  </>
  )
}

export default App
