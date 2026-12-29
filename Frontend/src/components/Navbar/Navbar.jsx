
function Navbar() {
  return (
    <nav className="w-full px-8 md:px-16 py-6 flex items-center justify-between">
      
      {/* Logo */}
      <div className="text-2xl font-bold tracking-wider text-white">
        NIGHT <span className="text-purple-300">OWL.</span>
      </div>

      {/* Navigation */}
      <div className="hidden md:flex items-center gap-10 text-sm text-gray-300">
        <a href="#" className="hover:text-purple-300 transition">Home</a>
        <a href="#" className="hover:text-purple-300 transition">Stories</a>
        <a href="#" className="hover:text-purple-300 transition">Categories</a>
        <a href="#" className="hover:text-purple-300 transition">About</a>
      </div>

      {/* Button */}
      <button className="px-6 py-3 rounded-full border border-purple-300/40 text-purple-200 hover:bg-purple-300 hover:text-black transition">
        Explore
      </button>

    </nav>
  )
}

export default Navbar
