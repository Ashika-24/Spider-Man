import { motion } from "motion/react";
import { Link } from "react-router";
import { Coffee, Wifi, BookOpen, Music, Users, Armchair, Clock, IndianRupee, Check } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function GardenCafe() {
  const amenities = [
    { icon: Armchair, title: "Comfortable Seating", description: "Chairs, sofas & bean bags" },
    { icon: Music, title: "Soft Music", description: "Peaceful ambiance" },
    { icon: BookOpen, title: "Books Corner", description: "Reading collection" },
    { icon: Wifi, title: "High-Speed WiFi", description: "Free for all guests" },
    { icon: Users, title: "Workspace", description: "Quiet zones for work" },
    { icon: Coffee, title: "Self-Service", description: "Help yourself anytime" },
  ];

  const pricingPlans = [
    {
      title: "Hourly",
      price: "250",
      duration: "First Hour",
      features: [
        "₹5 per minute after first hour",
        "Unlimited tea & coffee",
        "Free biscuits",
        "Free WiFi",
        "Comfortable seating",
      ],
      highlighted: false,
    },
    {
      title: "Monthly",
      price: "4,999",
      duration: "Per Month",
      features: [
        "Unlimited access",
        "Unlimited tea & coffee",
        "Free snacks daily",
        "Priority seating",
        "Free WiFi",
        "20% off food menu",
      ],
      highlighted: true,
    },
    {
      title: "Student",
      price: "199",
      duration: "First Hour",
      features: [
        "₹4 per minute after",
        "Valid student ID required",
        "Unlimited tea & coffee",
        "Free biscuits",
        "Free WiFi",
      ],
      highlighted: false,
    },
  ];

  const foodMenu = [
    { category: "Free", items: ["Masala Tea", "Black Coffee", "Green Tea", "Biscuits"] },
    { category: "Snacks ₹99-₹199", items: ["Sandwiches", "Samosas", "Pakoras", "French Fries", "Spring Rolls"] },
    { category: "Beverages ₹79-₹149", items: ["Cold Coffee", "Smoothies", "Fresh Juice", "Soft Drinks"] },
    { category: "Meals ₹199-₹299", items: ["Pasta", "Noodles", "Burgers", "Wraps"] },
  ];

  const galleryImages = [
    "https://images.unsplash.com/photo-1769501203611-8fdaa2373826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    "https://images.unsplash.com/photo-1755183813510-ece4dd2efc24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    "https://images.unsplash.com/photo-1776100222001-71855e66dcf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    "https://images.unsplash.com/photo-1623178623479-a0c0860ec73f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    "https://images.unsplash.com/photo-1692627806647-2ca49614fa44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    "https://images.unsplash.com/photo-1598979180456-29ac0ecef218?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
  ];

  return (
    <div className="pt-20">
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1769184620896-def3a1a780ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Garden Cafe"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 to-emerald-900/60" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl mb-6">Garden Café</h1>
            <p className="text-xl md:text-2xl text-green-100">
              Your peaceful sanctuary for work, study, and relaxation
            </p>
          </motion.div>
        </div>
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
              Café Amenities
            </h2>
            <p className="text-xl text-neutral-600">
              Everything you need for a productive day
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {amenities.map((amenity, index) => (
              <motion.div
                key={amenity.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center mb-4">
                  <amenity.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl text-neutral-900 mb-2">{amenity.title}</h3>
                <p className="text-neutral-600">{amenity.description}</p>
              </motion.div>
            ))}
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
              Simple Pricing
            </h2>
            <p className="text-xl text-neutral-600">
              Pay only for the time you use
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white rounded-2xl p-8 ${
                  plan.highlighted
                    ? "ring-4 ring-green-600 shadow-2xl scale-105"
                    : "shadow-lg"
                }`}
              >
                {plan.highlighted && (
                  <div className="bg-green-600 text-white text-sm px-4 py-1 rounded-full inline-block mb-4">
                    Best Value
                  </div>
                )}
                <h3 className="text-2xl text-neutral-900 mb-2">{plan.title}</h3>
                <div className="flex items-baseline mb-6">
                  <span className="text-5xl text-neutral-900">₹{plan.price}</span>
                  <span className="text-neutral-600 ml-2">/ {plan.duration}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-neutral-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/booking"
                  className={`block text-center py-3 rounded-lg transition-colors ${
                    plan.highlighted
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-neutral-100 text-neutral-900 hover:bg-neutral-200"
                  }`}
                >
                  Book Now
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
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
              Food & Beverages
            </h2>
            <p className="text-xl text-neutral-600">
              Delicious treats to fuel your day
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {foodMenu.map((section, index) => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-neutral-50 to-green-50 p-6 rounded-xl"
              >
                <h3 className="text-xl text-neutral-900 mb-4 pb-2 border-b-2 border-green-600">
                  {section.category}
                </h3>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="text-neutral-700 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-green-600 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-green-100 p-8 rounded-xl text-center"
          >
            <Coffee className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-2xl text-neutral-900 mb-2">Self-Service System</h3>
            <p className="text-neutral-700">
              Help yourself to unlimited tea, coffee, and biscuits anytime during your stay!
            </p>
          </motion.div>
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
              Ambience Gallery
            </h2>
            <p className="text-xl text-neutral-400">
              Step into our green paradise
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative h-64 rounded-xl overflow-hidden group"
              >
                <ImageWithFallback
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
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
            <Clock className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl mb-6">
              Ready to Start Your Day?
            </h2>
            <p className="text-xl mb-8">
              Book your spot and enjoy a peaceful, productive environment
            </p>
            <Link
              to="/booking"
              className="inline-block px-8 py-4 bg-white text-green-600 rounded-lg hover:bg-neutral-100 transition-all transform hover:scale-105"
            >
              Reserve Your Spot
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
