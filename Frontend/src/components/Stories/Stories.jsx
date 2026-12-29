
const stories = [
  {
    category: "Technology",
    title: "The Future of Artificial Intelligence",
    description: "Discover how AI is changing the way we think, create and work.",
    number: "01",
  },
  {
    category: "Creativity",
    title: "Finding Inspiration in the Dark",
    description: "Sometimes the best ideas come when the world gets quiet.",
    number: "02",
  },
  {
    category: "Lifestyle",
    title: "Why Night Owls Think Differently",
    description: "Explore the creativity and curiosity behind late-night minds.",
    number: "03",
  },
]

function Stories() {
  return (
    <section className="bg-[#1D1930] px-8 py-24 md:px-16">
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-purple-300">
            The Journal
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Featured Stories<span className="text-purple-300">.</span>
          </h2>
        </div>

        <p className="max-w-md leading-7 text-gray-400">
          A collection of ideas, perspectives and stories
          worth staying up for.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {stories.map((story) => (
          <article
            key={story.number}
            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-2 hover:border-purple-300/40"
          >
            <div className="mb-12 flex items-center justify-between">
              <span className="text-sm text-purple-300">
                {story.category}
              </span>

              <span className="text-2xl text-white/20">
                {story.number}
              </span>
            </div>

            <h3 className="mb-4 text-2xl font-semibold text-white">
              {story.title}
            </h3>

            <p className="mb-8 leading-7 text-gray-400">
              {story.description}
            </p>

            <button className="text-sm font-medium text-purple-300 transition group-hover:text-white">
              Read Story →
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Stories
