import Navbar from "./components/Navbar/Navbar"

function App() {
  return (
    <div className="min-h-screen bg-[#171426]">
      <Navbar />

      <div className="flex min-h-[70vh] items-center justify-center">
        <h1 className="text-5xl font-bold text-purple-300">
          Welcome to Night Owl 🦉
        </h1>
      </div>
    </div>
  )
}

export default App