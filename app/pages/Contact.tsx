import { motion } from "motion/react";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      content: "123 Whitefield Main Road\nWhitefield, Bangalore - 560066\nKarnataka, India",
      link: "https://maps.google.com",
    },
    {
      icon: Phone,
      title: "Phone",
      content: "+91 80123 45678\n+91 98765 43210",
      link: "tel:+918012345678",
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@thegardenhour.com\nbookings@thegardenhour.com",
      link: "mailto:info@thegardenhour.com",
    },
    {
      icon: Clock,
      title: "Opening Hours",
      content: "Monday - Sunday\n11:00 AM - 1:00 AM\nAll Days Open",
      link: null,
    },
  ];

  const faqs = [
    {
      question: "Do I need to book in advance?",
      answer: "Walk-ins are welcome! However, we recommend booking in advance for groups of 5+ people or during weekends and holidays to ensure availability.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept cash, all major credit/debit cards, UPI, PhonePe, Google Pay, and Paytm. Online payment is available during booking.",
    },
    {
      question: "Is there a student discount?",
      answer: "Yes! Students get special hourly rates at ₹199 for the first hour (regular ₹250). Valid student ID must be presented at the counter.",
    },
    {
      question: "Can I bring outside food?",
      answer: "Outside food is not permitted. However, we offer a wide variety of complimentary and paid food options, including tea, coffee, snacks, and meals.",
    },
    {
      question: "Are there age restrictions for the gaming arena?",
      answer: "The gaming arena is suitable for all ages! However, children under 12 must be accompanied by an adult. Some games may have height or age recommendations.",
    },
    {
      question: "Can I host a birthday party or corporate event?",
      answer: "Absolutely! We offer special packages for birthday parties, corporate events, and team building activities. Contact us for custom packages starting from ₹5,999.",
    },
    {
      question: "Is WiFi really free?",
      answer: "Yes! High-speed WiFi is completely free for all visitors. We also provide power outlets at most seating areas for your devices.",
    },
    {
      question: "What if I need to cancel my booking?",
      answer: "Cancellations are free if made at least 2 hours before your scheduled time. For cancellations within 2 hours, a 50% charge may apply.",
    },
    {
      question: "Do you have parking facilities?",
      answer: "Yes, we have ample parking space for both two-wheelers and four-wheelers. Parking is free for all our guests.",
    },
    {
      question: "Can I work/study for the whole day?",
      answer: "Yes! Many of our customers use the café as a workspace. With our hourly pricing, you can stay as long as you want. Monthly memberships offer even better value for regular visitors.",
    },
  ];

  const socialMedia = [
    { name: "WhatsApp", number: "+91 98765 43210", link: "https://wa.me/919876543210" },
    { name: "Instagram", handle: "@thegardenhour", link: "https://instagram.com/thegardenhour" },
    { name: "Facebook", handle: "TheGardenHour", link: "https://facebook.com/thegardenhour" },
    { name: "Twitter", handle: "@gardenhour", link: "https://twitter.com/gardenhour" },
  ];

  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl mb-6">Get in Touch</h1>
            <p className="text-xl text-green-100">
              We'd love to hear from you. Visit us or reach out anytime!
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg"
              >
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <info.icon className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg text-neutral-900 mb-2">{info.title}</h3>
                {info.link ? (
                  <a
                    href={info.link}
                    className="text-sm text-neutral-600 hover:text-green-600 whitespace-pre-line"
                  >
                    {info.content}
                  </a>
                ) : (
                  <p className="text-sm text-neutral-600 whitespace-pre-line">{info.content}</p>
                )}
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white p-8 rounded-2xl shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <MessageSquare className="w-8 h-8 text-green-600" />
                  <h2 className="text-3xl text-neutral-900">Send a Message</h2>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="contact-name">Your Name</Label>
                    <Input
                      id="contact-name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="contact-email">Email</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="contact-phone">Phone</Label>
                      <Input
                        id="contact-phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        className="mt-2"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="contact-message">Message</Label>
                    <Textarea
                      id="contact-message"
                      placeholder="Tell us how we can help you..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={5}
                      className="mt-2"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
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
              <div className="bg-white p-8 rounded-2xl shadow-xl h-96">
                <h3 className="text-2xl text-neutral-900 mb-4">Find Us</h3>
                <div className="w-full h-64 bg-neutral-200 rounded-xl flex items-center justify-center">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.84916296526!2d77.6309395!3d12.9539974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae6b7b0f4c7b7f%3A0x1f2b5b5b5b5b5b5b!2sWhitefield%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0, borderRadius: "0.75rem" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl">
                <h3 className="text-2xl text-neutral-900 mb-4">Connect With Us</h3>
                <div className="space-y-3">
                  {socialMedia.map((social) => (
                    <a
                      key={social.name}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-white rounded-lg hover:bg-green-50 transition-colors group"
                    >
                      <span className="text-neutral-900">{social.name}</span>
                      <span className="text-green-600 group-hover:text-green-700">
                        {social.handle || social.number}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl text-neutral-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-neutral-600">
              Find answers to common questions
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-neutral-50 rounded-xl px-6 border-0"
                >
                  <AccordionTrigger className="text-left hover:no-underline">
                    <span className="text-lg text-neutral-900">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-neutral-600 pb-4">{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center bg-gradient-to-r from-green-600 to-emerald-600 text-white p-8 rounded-2xl"
          >
            <h3 className="text-2xl mb-2">Still have questions?</h3>
            <p className="text-green-100 mb-4">
              Our team is here to help! Call us or send a WhatsApp message.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+918012345678"
                className="px-6 py-3 bg-white text-green-600 rounded-lg hover:bg-neutral-100 transition-colors"
              >
                Call Now
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
