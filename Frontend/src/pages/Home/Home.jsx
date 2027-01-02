import Book from "../../components/Book/Book.jsx";

const Home = () => {
  return (
    <main className="vintage-background min-h-screen overflow-hidden text-[#191716]">

      {/* Navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-12">

        <a href="#" className="flex items-center gap-3">
          <span className="text-3xl text-[#B9785D]">✦</span>
          <span className="text-2xl font-bold tracking-[0.18em] text-[#191716]">
            NIGHT OWL
          </span>
        </a>

        <div className="hidden items-center gap-10 text-sm tracking-widest text-[#33251F] md:flex">
          <a href="#home" className="transition hover:text-[#B9785D]">HOME</a>
          <a href="#about" className="transition hover:text-[#B9785D]">ABOUT</a>
          <a href="#stories" className="transition hover:text-[#B9785D]">STORIES</a>
          <a href="#contact" className="transition hover:text-[#B9785D]">CONTACT</a>
        </div>

        <button className="rounded-full border border-[#33251F] px-5 py-2 text-sm tracking-wider text-[#191716] transition hover:bg-[#191716] hover:text-[#F5EFE5]">
          EXPLORE
        </button>

      </nav>

      {/* Hero */}
      <section
        id="home"
        className="mx-auto grid min-h-[78vh] max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-2 lg:px-12"
      >

        {/* Left Content */}
        <div className="relative z-10">

          <p className="mb-6 text-xs uppercase tracking-[0.45em] text-[#B9785D]">
            A world beyond the pages
          </p>

          <h1 className="max-w-xl text-6xl leading-[1.08] text-[#191716] md:text-7xl lg:text-8xl">
            Where
            <span className="block italic text-[#B9785D]">
              Stories
            </span>
            Come Alive.
          </h1>

          <div className="my-8 h-px w-24 bg-[#B49A70]" />

          <p className="max-w-md text-base leading-8 text-[#49352B] md:text-lg">
            Welcome to Night Owl, a quiet corner of the world
            where imagination never sleeps and every page
            holds a new adventure.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">

            <a
              href="#stories"
              className="border border-[#B9785D] bg-[#B9785D] px-8 py-4 text-sm tracking-[0.15em] text-[#191716] transition duration-300 hover:bg-[#A9654C] hover:text-[#F5EFE5]"
            >
              DISCOVER STORIES
            </a>

            <span className="text-sm italic text-[#80644B]">
              Turn the page. Enter the story.
            </span>

          </div>

          <div className="mt-20 flex items-center gap-4 text-xs tracking-[0.3em] text-[#80644B]">
            <span>EST.</span>
            <span className="h-px w-12 bg-[#80644B]" />
            <span>WHERE DREAMS LIVE FOREVER</span>
          </div>

        </div>

        {/* Interactive Blog Book */}
        <div className="flex items-center justify-center py-12">
          <Book />
        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-[#B49A70]/40 px-6 py-6 text-center text-xs tracking-[0.3em] text-[#33251F]">
        NIGHT OWL © 2027 · A STORY IS WAITING
      </footer>

    </main>
  );
};

export default Home;