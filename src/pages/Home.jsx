
const Home = () => {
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

      </main>
  </>
  )
}

export default Home
