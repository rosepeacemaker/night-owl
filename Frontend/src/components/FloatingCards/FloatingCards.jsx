
const cards = [
  {
    icon: "✍️",
    title: "Write",
    description: "Turn your thoughts into stories.",
    position: "top-8 left-6",
  },
  {
    icon: "📖",
    title: "Explore",
    description: "Discover ideas worth reading.",
    position: "bottom-8 right-6",
  },
  {
    icon: "🌙",
    title: "Create",
    description: "Find inspiration after dark.",
    position: "top-1/2 right-4",
  },
];

const FloatingCards = () => {
  return (
    <div className="relative min-h-[420px] overflow-hidden rounded-3xl">
      {cards.map((card, index) => (
        <div
          key={card.title}
          className={`absolute ${card.position} w-52 rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-xl backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-purple-300/30`}
          style={{
            animation: `float 4s ease-in-out ${index * 0.5}s infinite`,
          }}
        >
          <div className="mb-3 text-2xl">{card.icon}</div>

          <h3 className="text-lg font-semibold text-white">
            {card.title}
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-purple-100/60">
            {card.description}
          </p>
        </div>
      ))}

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
      `}</style>
    </div>
  );
};

export default FloatingCards;
