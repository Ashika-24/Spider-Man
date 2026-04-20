import { Link } from "react-router";
import { motion } from "motion/react";
import { Wifi, Sofa, BookOpen, Gamepad2, Trophy, GraduationCap, Coffee, Utensils, Star } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Home() {
  const features = [
    { icon: Wifi, title: "Free WiFi", description: "High-speed internet" },
    { icon: Sofa, title: "Cozy Seating", description: "Comfortable spaces" },
    { icon: BookOpen, title: "Books Corner", description: "Reading zone" },
    { icon: Gamepad2, title: "Gaming Zone", description: "Latest games" },
    { icon: Trophy, title: "Tournaments", description: "Regular events" },
    { icon: GraduationCap, title: "Student Discounts", description: "Special rates" },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Student",
      text: "Perfect place to study! Quiet ambiance and unlimited coffee. The hourly rate is so affordable.",
      rating: 5,
    },
    {
      name: "Rahul Verma",
      role: "Freelancer",
      text: "I work here daily. Great workspace, amazing vibe, and the gaming zone is perfect for breaks!",
      rating: 5,
    },
    {
      name: "Aarav Patel",
      role: "Gamer",
      text: "The gaming arena is insane! State-of-the-art equipment and competitive tournaments every week.",
      rating: 5,
    },
  ];

  return (
    <div>
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1755183813510-ece4dd2efc24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Garden Cafe and Gaming Arena"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
        </div>

        <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl mb-6">
              Relax. Work. Play.
            </h1>
            <p className="text-2xl md:text-3xl mb-4 text-green-300">
              Pay only for the time you spend.
            </p>
            <p className="text-lg md:text-xl mb-12 text-neutral-200 max-w-2xl mx-auto">
              The Garden Hour is a pay-per-hour café and gaming destination where customers enjoy a peaceful atmosphere, food, workspaces, and exciting games.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/booking"
                className="px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all transform hover:scale-105 text-lg"
              >
                Book Now
              </Link>
              <Link
                to="/booking"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white rounded-lg hover:bg-white/20 transition-all text-lg"
              >
                View Pricing
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </div>
        </motion.div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl text-neutral-900 mb-4">
              Everything You Need
            </h2>
            <p className="text-xl text-neutral-600">
              A perfect blend of relaxation and excitement
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-neutral-50 rounded-xl hover:bg-green-50 transition-colors group"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-600 transition-colors">
                  <feature.icon className="w-8 h-8 text-green-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-neutral-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-neutral-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl mb-6">
                Garden Café
              </h2>
              <p className="text-xl text-neutral-300 mb-6">
                Peaceful workspace surrounded by nature, perfect for studying or working remotely.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Coffee className="w-6 h-6 text-green-400" />
                  <span>Unlimited tea & coffee included</span>
                </div>
                <div className="flex items-center gap-3">
                  <Utensils className="w-6 h-6 text-green-400" />
                  <span>Fresh food & snacks available</span>
                </div>
              </div>
              <Link
                to="/garden-cafe"
                className="inline-block px-6 py-3 bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
              >
                Explore Café
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-2xl overflow-hidden"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1769501203611-8fdaa2373826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt="Garden Cafe Interior"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-2xl overflow-hidden order-2 md:order-1"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758410473603-616660032c2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt="Gaming Arena"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/20 to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <h2 className="text-4xl md:text-5xl mb-6">
                <span className="text-cyan-400">Gaming</span> Arena
              </h2>
              <p className="text-xl text-neutral-300 mb-6">
                High-tech gaming zone with the latest interactive games and regular tournaments.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Gamepad2 className="w-6 h-6 text-cyan-400" />
                  <span>8+ Interactive Games</span>
                </div>
                <div className="flex items-center gap-3">
                  <Trophy className="w-6 h-6 text-cyan-400" />
                  <span>Weekly Tournaments</span>
                </div>
              </div>
              <Link
                to="/gaming-arena"
                className="inline-block px-6 py-3 bg-cyan-600 rounded-lg hover:bg-cyan-700 transition-colors"
              >
                Explore Arena
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl text-neutral-900 mb-4">
              What People Say
            </h2>
            <p className="text-xl text-neutral-600">
              Loved by students, professionals, and gamers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-neutral-700 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="text-neutral-900">{testimonial.name}</p>
                  <p className="text-sm text-neutral-500">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl mb-6">
              Ready to Experience?
            </h2>
            <p className="text-xl mb-8">
              Book your spot now and enjoy premium amenities
            </p>
            <Link
              to="/booking"
              className="inline-block px-8 py-4 bg-white text-green-600 rounded-lg hover:bg-neutral-100 transition-all transform hover:scale-105 text-lg"
            >
              Book Your Visit
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
