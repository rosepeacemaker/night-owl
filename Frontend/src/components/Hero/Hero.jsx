
function Hero() {
  return (
    <section className="min-h-[85vh] px-8 md:px-16 flex items-center">
      <div className="max-w-2xl">
        <p className="mb-6 text-sm uppercase tracking-[0.4em] text-purple-300">
          Stories after dark
        </p>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white">
          Where Every
          <span className="block text-purple-300">
            Story Comes Alive.
          </span>
        </h1>

        <p className="mt-8 max-w-lg text-lg leading-8 text-gray-400">
          Explore ideas, discover stories, and find inspiration
          in every corner of the night.
        </p>

        <button className="mt-10 rounded-full bg-purple-300 px-8 py-4 font-semibold text-[#171426] hover:bg-purple-200 transition">
          Discover Stories →
        </button>
      </div>
    </section>
  )
}

export default Hero
