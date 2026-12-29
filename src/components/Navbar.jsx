import { Link } from "react-router-dom"
const Navbar = () => {
  return (
   <>
     <header className="sticky top-0 bg-card border-b border-border">
          <nav className="max-w-6xl mx-auto flex justify-between items-center px-4 py-4">
           <Link to='/' className="font-serif font-bold text-xl text-accent">
               RecipeFinder   
           </Link>

           <Link to='/' className="text-text hover:text-accent font-medium">
                Home
           </Link>
    
          </nav>
     </header>

     </>
  )
}

export default Navbar
