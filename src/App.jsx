
import './App.css'
import Navbar from './components/Navbar'
import {Routes,Route} from "react-router-dom"
import Home from './pages/Home'
import Notfound from './pages/Notfound'
function App() {
  return (
  <> 
    <div className='min-h-screen bg-background text-text font-sans'>
       <Navbar/>
      <Routes>
         <Route path='/' element={<Home/>}/>
         <Route path='*' element={<Notfound/>}/>
      </Routes> 
    </div>
  
  </>
  )
}

export default App
