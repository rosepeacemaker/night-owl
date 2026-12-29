import Navbar from "./components/Navbar/Navbar"
import Hero from './components/Hero/Hero';
import Stories from './components/Stories/Stories';


function App() {
  return (
    <div className="min-h-screen bg-[#171426]">
      <Navbar />
      <Hero />
<Stories />
      <div className="flex min-h-[70vh] items-center justify-center">
        <h1 className="text-5xl font-bold text-purple-300">
          Welcome to Night Owl 🦉
        </h1>
      </div>
    </div>
  )
}

export default App