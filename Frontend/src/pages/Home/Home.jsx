
import React from "react";

const Home = () => {
  return (
    <main className="vintage-background min-h-screen overflow-hidden text-[#E9DCC5]">

      {/* Navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-12">

        <a href="#" className="flex items-center gap-3">
          <span className="text-3xl text-[#C2A77D]">✦</span>
          <span className="text-2xl font-bold tracking-[0.18em]">
            NIGHT OWL
          </span>
        </a>

        <div className="hidden items-center gap-10 text-sm tracking-widest text-[#C2A77D] md:flex">
          <a href="#home" className="transition hover:text-white">HOME</a>
          <a href="#about" className="transition hover:text-white">ABOUT</a>
          <a href="#stories" className="transition hover:text-white">STORIES</a>
          <a href="#contact" className="transition hover:text-white">CONTACT</a>
        </div>

        <button className="rounded-full border border-[#80644B] px-5 py-2 text-sm tracking-wider transition hover:bg-[#80644B]">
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

          <p className="mb-6 text-xs uppercase tracking-[0.45em] text-[#C2A77D]">
            A world beyond the pages
          </p>

          <h1 className="max-w-xl text-6xl leading-[1.08] md:text-7xl lg:text-8xl">
            Where
            <span className="block italic text-[#C2A77D]">
              Stories
            </span>
            Come Alive.
          </h1>

          <div className="my-8 h-px w-24 bg-[#C2A77D]" />

          <p className="max-w-md text-base leading-8 text-[#B9A995] md:text-lg">
            Welcome to Night Owl, a quiet corner of the world
            where imagination never sleeps and every page
            holds a new adventure.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">

            <a
              href="#stories"
              className="gold-border bg-[#80644B] px-8 py-4 text-sm tracking-[0.15em] text-[#F5EBDD] transition duration-300 hover:bg-[#9A7857]"
            >
              DISCOVER STORIES
            </a>

            <span className="text-sm italic text-[#C2A77D]">
              Turn the page. Enter the story.
            </span>

          </div>

          <div className="mt-20 flex items-center gap-4 text-xs tracking-[0.3em] text-[#80644B]">
            <span>EST.</span>
            <span className="h-px w-12 bg-[#80644B]" />
            <span>WHERE DREAMS LIVE FOREVER</span>
          </div>

        </div>

        {/* Right Side - Temporary Book Illustration */}
        <div className="flex items-center justify-center py-8">

          <div className="book-shadow relative w-full max-w-[440px]">

            {/* Book */}
            <div className="relative mx-auto flex aspect-[1.35/1] w-[90%] items-center">

              {/* Left Pages */}
              <div className="book-pages relative h-[90%] flex-1 rounded-l-md border-r-2 border-[#B49A74] shadow-inner">

                <div className="absolute inset-5 border border-[#B49A74]/60 p-3">
                  <div className="flex h-full flex-col items-center justify-center text-center text-[#60432F]">
                    <span className="text-2xl">✦</span>
                    <p className="mt-4 text-xs tracking-[0.2em]">CHAPTER I</p>
                    <p className="mt-4 text-2xl italic">The Beginning</p>
                    <div className="mt-5 h-px w-12 bg-[#80644B]" />
                  </div>
                </div>

              </div>

              {/* Right Pages */}
              <div className="book-pages relative h-[90%] flex-1 rounded-r-md shadow-inner">

                <div className="absolute inset-5 border border-[#B49A74]/60 p-3">
                  <div className="flex h-full flex-col items-center justify-center text-center text-[#60432F]">
                    <span className="text-3xl">❧</span>
                    <p className="mt-4 text-xs tracking-[0.2em]">A NEW WORLD</p>
                    <p className="mt-3 text-sm italic leading-6">
                      Every story begins with a single page...
                    </p>
                    <span className="mt-5 text-xl">✦</span>
                  </div>
                </div>

              </div>

              {/* Book Spine */}
              <div className="absolute left-1/2 top-[5%] h-[90%] w-[8px] -translate-x-1/2 rounded-full bg-[#80644B] shadow-lg" />

            </div>

            {/* Book Cover */}
            <div className="book-cover absolute -inset-3 -z-10 rounded-lg border-2 border-[#C2A77D]/50 shadow-2xl" />

            <p className="mt-7 text-center text-xs tracking-[0.4em] text-[#C2A77D]">
              OPEN YOUR IMAGINATION
            </p>

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-[#80644B]/30 px-6 py-6 text-center text-xs tracking-[0.3em] text-[#80644B]">
        NIGHT OWL © 2027 · A STORY IS WAITING
      </footer>

    </main>
  );
};

export default Home;
