
import OwlScene from "../../components/OwlScene";
import FloatingCards from "../../components/FloatingCards";

const Home = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#100D18] px-6 py-8 text-white">

      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

        {/* Left Content */}
        <div className="space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.35em] text-purple-300">
            Stories Beyond Midnight
          </p>

          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Explore the
            <span className="block text-purple-300">
              Unknown.
            </span>
          </h1>

          <p className="max-w-md text-base leading-8 text-gray-400">
            A place for curious minds, creative thinkers,
            and people who find inspiration in every story.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="rounded-full bg-purple-400 px-7 py-3 font-semibold text-[#171321] transition hover:bg-purple-300">
              Explore Stories
            </button>

            <button className="rounded-full border border-white/20 px-7 py-3 transition hover:bg-white/10">
              Discover More
            </button>
          </div>
        </div>

        {/* Right Visual */}
        <div className="space-y-6">
          <OwlScene />
          <FloatingCards />
        </div>

      </section>
    </main>
  );
};

export default Home;
