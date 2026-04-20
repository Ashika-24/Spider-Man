import { motion } from "motion/react";
import { useState } from "react";
import { Calendar, Clock, Users, Mail, Phone, User, CreditCard, CheckCircle, PartyPopper, Briefcase } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";

export default function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    people: "",
    option: "cafe",
    specialRequests: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const membershipPlans = [
    {
      title: "Café Monthly",
      price: "4,999",
      features: [
        "Unlimited café access",
        "Unlimited tea & coffee",
        "Free snacks daily",
        "Priority seating",
        "20% off food menu",
      ],
    },
    {
      title: "Café + Gaming",
      price: "7,999",
      features: [
        "Everything in Café Monthly",
        "10 gaming sessions/month",
        "10% off group packages",
        "Tournament entry discounts",
      ],
    },
    {
      title: "Premium",
      price: "12,999",
      features: [
        "Unlimited café access",
        "Unlimited gaming access",
        "Free food daily (1 meal)",
        "Priority tournament entry",
        "Bring +1 guest anytime",
      ],
    },
  ];

  const specialPackages = [
    {
      icon: PartyPopper,
      title: "Birthday Party",
      price: "From ₹5,999",
      description: "Celebration package with decorations, cake, games, and food",
      color: "pink",
    },
    {
      icon: Briefcase,
      title: "Corporate Event",
      price: "From ₹8,999",
      description: "Team building activities, full venue access, catering included",
      color: "blue",
    },
  ];

  return (
    <div className="pt-20 bg-neutral-50">
      <section className="py-20 bg-gradient-to-br from-green-600 via-emerald-600 to-cyan-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl mb-6">Book Your Visit</h1>
            <p className="text-xl text-green-100">
              Reserve your spot at The Garden Hour
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white p-8 rounded-2xl shadow-xl">
                <h2 className="text-3xl text-neutral-900 mb-6">Reservation Form</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="flex items-center gap-2 mb-2">
                      <User className="w-4 h-4" />
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone" className="flex items-center gap-2 mb-2">
                        <Phone className="w-4 h-4" />
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="email" className="flex items-center gap-2 mb-2">
                        <Mail className="w-4 h-4" />
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="date" className="flex items-center gap-2 mb-2">
                        <Calendar className="w-4 h-4" />
                        Date
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="time" className="flex items-center gap-2 mb-2">
                        <Clock className="w-4 h-4" />
                        Time
                      </Label>
                      <Input
                        id="time"
                        type="time"
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="people" className="flex items-center gap-2 mb-2">
                      <Users className="w-4 h-4" />
                      Number of People
                    </Label>
                    <Input
                      id="people"
                      type="number"
                      min="1"
                      placeholder="1"
                      value={formData.people}
                      onChange={(e) => setFormData({ ...formData, people: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label className="mb-3 block">Select Option</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {["cafe", "gaming", "both"].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setFormData({ ...formData, option })}
                          className={`py-3 rounded-lg border-2 transition-all ${
                            formData.option === option
                              ? "border-green-600 bg-green-50 text-green-600"
                              : "border-neutral-200 hover:border-neutral-300"
                          }`}
                        >
                          {option === "cafe" ? "Café" : option === "gaming" ? "Gaming" : "Both"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="requests">Special Requests (Optional)</Label>
                    <Textarea
                      id="requests"
                      placeholder="Any special requirements or questions?"
                      value={formData.specialRequests}
                      onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                      className="mt-2"
                      rows={3}
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg"
                  >
                    {submitted ? (
                      <span className="flex items-center justify-center gap-2">
                        <CheckCircle className="w-5 h-5" />
                        Booking Submitted!
                      </span>
                    ) : (
                      "Submit Booking"
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl">
                <h3 className="text-2xl text-neutral-900 mb-4">Booking Information</h3>
                <div className="space-y-3 text-neutral-700">
                  <p className="flex items-start gap-2">
                    <Clock className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Walk-ins welcome, but booking recommended for groups</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <CreditCard className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Payment accepted: Cash, Cards, UPI, PhonePe, Google Pay</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Calendar className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Cancellation free up to 2 hours before scheduled time</span>
                  </p>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-2xl text-neutral-900 mb-4">Quick Pricing Reference</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-green-600 pl-4">
                    <h4 className="text-neutral-900 mb-1">Garden Café</h4>
                    <p className="text-sm text-neutral-600">
                      ₹250 first hour + ₹5/min after<br />
                      Student: ₹199 first hour
                    </p>
                  </div>
                  <div className="border-l-4 border-cyan-600 pl-4">
                    <h4 className="text-neutral-900 mb-1">Gaming Arena</h4>
                    <p className="text-sm text-neutral-600">
                      ₹300-₹500 per game<br />
                      Group packages: ₹1,500-₹4,000
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {specialPackages.map((pkg) => (
                  <div
                    key={pkg.title}
                    className={`bg-gradient-to-br ${
                      pkg.color === "pink"
                        ? "from-pink-50 to-rose-50"
                        : "from-blue-50 to-cyan-50"
                    } p-6 rounded-xl`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        pkg.color === "pink" ? "bg-pink-600" : "bg-blue-600"
                      }`}>
                        <pkg.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg text-neutral-900 mb-1">{pkg.title}</h4>
                        <p className="text-sm text-neutral-600 mb-2">{pkg.description}</p>
                        <p className={`${
                          pkg.color === "pink" ? "text-pink-600" : "text-blue-600"
                        }`}>
                          {pkg.price}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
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
              Membership Plans
            </h2>
            <p className="text-xl text-neutral-600">
              Save more with our monthly memberships
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {membershipPlans.map((plan, index) => (
              <motion.div
                key={plan.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white rounded-2xl p-8 shadow-lg ${
                  index === 1 ? "ring-4 ring-green-600 scale-105" : ""
                }`}
              >
                {index === 1 && (
                  <div className="bg-green-600 text-white text-sm px-4 py-1 rounded-full inline-block mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl text-neutral-900 mb-2">{plan.title}</h3>
                <div className="flex items-baseline mb-6">
                  <span className="text-5xl text-neutral-900">₹{plan.price}</span>
                  <span className="text-neutral-600 ml-2">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-neutral-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${
                    index === 1
                      ? "bg-green-600 hover:bg-green-700"
                      : "bg-neutral-900 hover:bg-neutral-800"
                  } text-white`}
                >
                  Get Started
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
