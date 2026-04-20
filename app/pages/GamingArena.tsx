import { motion } from "motion/react";
import { Link } from "react-router";
import { Zap, Target, Users, Trophy, Rocket, Shield, Eye, Cpu } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function GamingArena() {
  const games = [
    { icon: Target, name: "Grid", description: "Fast-paced digital floor game", price: "₹300" },
    { icon: Zap, name: "Mega Grid", description: "Extended grid challenges", price: "₹400" },
    { icon: Rocket, name: "Hoops", description: "Digital basketball action", price: "₹350" },
    { icon: Shield, name: "Arena", description: "Digital dodgeball battles", price: "₹400" },
    { icon: Cpu, name: "Mega Laser", description: "Laser maze adventure", price: "₹500" },
    { icon: Target, name: "Pipes", description: "Strategy pipe game", price: "₹300" },
    { icon: Users, name: "Push", description: "Team pushing challenge", price: "₹350" },
    { icon: Eye, name: "Hide", description: "Digital hide & seek", price: "₹400" },
    { icon: Zap, name: "Control", description: "Territory control game", price: "₹350" },
    { icon: Trophy, name: "Strike", description: "Precision strike game", price: "₹450" },
  ];

  const packages = [
    {
      title: "Friends Pack",
      price: "1,500",
      people: "4-6 People",
      features: [
        "3 games of choice",
        "1 hour gaming session",
        "Free soft drinks",
        "Group photo",
      ],
      color: "cyan",
    },
    {
      title: "Party Pack",
      price: "2,500",
      people: "8-10 People",
      features: [
        "5 games of choice",
        "2 hour gaming session",
        "Snacks included",
        "Group photo & video",
        "Tournament setup",
      ],
      color: "purple",
    },
    {
      title: "Corporate Pack",
      price: "4,000",
      people: "15-20 People",
      features: [
        "All games access",
        "3 hour session",
        "Food & beverages",
        "Team building activities",
        "Professional photography",
        "Dedicated host",
      ],
      color: "orange",
    },
  ];

  const leaderboard = [
    { rank: 1, name: "Arjun K", score: "9850", game: "Mega Grid" },
    { rank: 2, name: "Sneha R", score: "9720", game: "Arena" },
    { rank: 3, name: "Rohan M", score: "9680", game: "Hoops" },
    { rank: 4, name: "Priya S", score: "9550", game: "Control" },
    { rank: 5, name: "Vikram P", score: "9480", game: "Strike" },
  ];

  return (
    <div className="pt-20 bg-black">
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1758410473603-616660032c2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Gaming Arena"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/80 via-purple-900/60 to-pink-900/80" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl mb-6">
              <span className="text-cyan-400">Gaming</span> Arena
            </h1>
            <p className="text-xl md:text-2xl text-purple-200">
              High-tech interactive gaming zone for the ultimate experience
            </p>
          </motion.div>
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-black to-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl text-white mb-4">
              Our Games
            </h2>
            <p className="text-xl text-neutral-400">
              State-of-the-art interactive gaming experiences
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {games.map((game, index) => (
              <motion.div
                key={game.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-gradient-to-br from-neutral-800 to-neutral-900 p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all group hover:scale-105"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <game.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl text-white mb-2">{game.name}</h3>
                <p className="text-sm text-neutral-400 mb-3">{game.description}</p>
                <div className="text-cyan-400 text-lg">{game.price}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl text-white mb-4">
              Group Packages
            </h2>
            <p className="text-xl text-neutral-400">
              Perfect for parties, events, and team building
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-br ${
                  pkg.color === "cyan"
                    ? "from-cyan-900/50 to-cyan-950/50 border-cyan-500/30"
                    : pkg.color === "purple"
                    ? "from-purple-900/50 to-purple-950/50 border-purple-500/30"
                    : "from-orange-900/50 to-orange-950/50 border-orange-500/30"
                } border-2 p-8 rounded-2xl hover:scale-105 transition-transform`}
              >
                <h3 className="text-2xl text-white mb-2">{pkg.title}</h3>
                <p className="text-neutral-400 mb-4">{pkg.people}</p>
                <div className="flex items-baseline mb-6">
                  <span className="text-5xl text-white">₹{pkg.price}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-neutral-300">
                      <Zap className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        pkg.color === "cyan"
                          ? "text-cyan-400"
                          : pkg.color === "purple"
                          ? "text-purple-400"
                          : "text-orange-400"
                      }`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/booking"
                  className={`block text-center py-3 rounded-lg transition-colors ${
                    pkg.color === "cyan"
                      ? "bg-cyan-600 hover:bg-cyan-700"
                      : pkg.color === "purple"
                      ? "bg-purple-600 hover:bg-purple-700"
                      : "bg-orange-600 hover:bg-orange-700"
                  } text-white`}
                >
                  Book Package
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Trophy className="w-16 h-16 text-yellow-400 mb-6" />
              <h2 className="text-4xl md:text-5xl text-white mb-6">
                Weekly Tournaments
              </h2>
              <p className="text-xl text-neutral-400 mb-6">
                Compete with the best players and win exciting prizes!
              </p>
              <div className="space-y-4 text-neutral-300">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                  <span>Every Saturday at 6 PM</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                  <span>Cash prizes up to ₹10,000</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                  <span>Registration: ₹200 per person</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                  <span>Open to all skill levels</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-neutral-800 to-neutral-900 p-8 rounded-2xl border border-yellow-500/30"
            >
              <h3 className="text-2xl text-white mb-6 flex items-center gap-3">
                <Trophy className="w-8 h-8 text-yellow-400" />
                Weekly Leaderboard
              </h3>
              <div className="space-y-3">
                {leaderboard.map((entry) => (
                  <div
                    key={entry.rank}
                    className="flex items-center justify-between p-4 bg-black/50 rounded-xl"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        entry.rank === 1
                          ? "bg-yellow-500"
                          : entry.rank === 2
                          ? "bg-gray-400"
                          : entry.rank === 3
                          ? "bg-orange-600"
                          : "bg-neutral-700"
                      }`}>
                        <span className="text-white text-sm">{entry.rank}</span>
                      </div>
                      <div>
                        <p className="text-white">{entry.name}</p>
                        <p className="text-xs text-neutral-500">{entry.game}</p>
                      </div>
                    </div>
                    <div className="text-cyan-400">{entry.score}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Gamepad2 className="w-16 h-16 mx-auto mb-6 text-white" />
            <h2 className="text-4xl md:text-5xl text-white mb-6">
              Ready to Play?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Book your gaming session and experience the thrill
            </p>
            <Link
              to="/booking"
              className="inline-block px-8 py-4 bg-white text-purple-600 rounded-lg hover:bg-neutral-100 transition-all transform hover:scale-105"
            >
              Book Gaming Session
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function Gamepad2({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
