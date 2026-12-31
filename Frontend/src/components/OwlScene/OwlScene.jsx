
const OwlScene = () => {
  return (
    <section className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-3xl bg-[#171321]">
      {/* Background glow */}
      <div className="absolute h-72 w-72 rounded-full bg-purple-600/20 blur-[100px]" />

      {/* Owl visual placeholder */}
      <div className="relative z-10 text-center">
        <div className="text-8xl drop-shadow-[0_0_35px_rgba(167,139,250,0.5)]">
          🦉
        </div>

        <h2 className="mt-6 text-2xl font-semibold tracking-wide text-white">
          Welcome to Night Owl
        </h2>

        <p className="mt-2 text-sm text-purple-200/70">
          Stories for the curious minds.
        </p>
      </div>

      {/* Decorative circles */}
      <div className="absolute left-10 top-10 h-16 w-16 rounded-full border border-purple-300/20" />
      <div className="absolute bottom-10 right-10 h-24 w-24 rounded-full border border-purple-300/20" />
    </section>
  );
};

export default OwlScene;
