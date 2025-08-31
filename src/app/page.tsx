"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  BookOpen,
  Target,
  TrendingUp,
  Users,
  Zap,
  Calendar,
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: "easeOut" },
};

const stats = [
  { number: "50K+", label: "Books Tracked" },
  { number: "2.3K+", label: "Active Readers" },
  { number: "4.8/5", label: "User Rating" },
  { number: "99.9%", label: "Uptime" },
];

const features = [
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: "Smart TBR Management",
    description:
      "Organize your To Be Read list with intelligent categorization, priority levels, and reading recommendations based on your preferences.",
    color: "text-emerald-400",
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Reading Goals & Tracking",
    description:
      "Set annual reading goals, track your progress in real-time, and get insights into your reading habits and patterns.",
    color: "text-blue-400",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Advanced Analytics",
    description:
      "Deep insights into your reading journey with beautiful charts, genre breakdowns, and reading velocity analytics.",
    color: "text-purple-400",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Reading Communities",
    description:
      "Connect with fellow readers, share recommendations, join book clubs, and discover new titles through our community features.",
    color: "text-orange-400",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Smart Recommendations",
    description:
      "AI-powered book suggestions based on your reading history, ratings, and preferences. Never run out of great books to read.",
    color: "text-yellow-400",
  },
  {
    icon: <Calendar className="w-6 h-6" />,
    title: "Reading Schedule",
    description:
      "Plan your reading with smart scheduling, estimated completion dates, and gentle reminders to keep you on track.",
    color: "text-pink-400",
  },
];

const testimonials = [
  {
    quote:
      "Finally, a reading tracker that actually gets it. The TBR management is game-changing.",
    author: "Sarah M.",
    books: "127 books tracked",
  },
  {
    quote:
      "The analytics helped me realize I read 3x more fantasy than I thought. Love the insights!",
    author: "Alex Chen",
    books: "89 books tracked",
  },
  {
    quote:
      "Best investment for my reading habit. The community features are incredible.",
    author: "Jordan K.",
    books: "203 books tracked",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-24">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-6"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent tracking-tight">
              tbrly
            </h1>
          </motion.div>
          <motion.p
            className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            The most intelligent reading tracker for book lovers who want to
            <span className="text-transparent bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text font-semibold">
              {" "}
              transform their reading journey
            </span>
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-300"
            >
              Start Free Trial
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-6 text-lg rounded-xl"
            >
              Watch Demo
            </Button>
          </motion.div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          variants={{
            animate: {
              transition: { staggerChildren: 0.1 },
            },
          }}
          initial="initial"
          animate="animate"
        >
          {stats.map((stat, index) => (
            <motion.div key={index} variants={fadeIn} className="text-center">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-slate-400 text-sm uppercase tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Everything You Need
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Powerful features designed to enhance every aspect of your reading
              experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <Card className="p-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 h-full">
                  <CardContent className="p-0">
                    <div className={`${feature.color} mb-4`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-white">
                      {feature.title}
                    </h3>
                    <p className="text-slate-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Loved by Readers
            </h2>
            <p className="text-xl text-slate-400">
              Join thousands of book lovers already tracking their reading
              journey
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 bg-slate-800/30 border-slate-700 backdrop-blur-sm">
                  <CardContent className="p-0">
                    <div className="text-slate-300 mb-4 italic">
                      "{testimonial.quote}"
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white font-semibold">
                        {testimonial.author}
                      </span>
                      <span className="text-slate-500 text-sm">
                        {testimonial.books}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pricing */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Simple Pricing
            </h2>
            <p className="text-xl text-slate-400">
              Choose the plan that fits your reading lifestyle
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="p-6 bg-slate-800/30 border-slate-700">
              <CardContent className="p-0 text-center">
                <h3 className="text-2xl font-bold mb-2">Free</h3>
                <div className="text-3xl font-bold mb-4">
                  $0<span className="text-lg text-slate-400">/month</span>
                </div>
                <ul className="text-slate-400 space-y-2 mb-6 text-left">
                  <li>• Track up to 50 books</li>
                  <li>• Basic analytics</li>
                  <li>• Mobile app access</li>
                  <li>• Community features</li>
                </ul>
                <Button
                  variant="outline"
                  className="w-full border-slate-600 text-slate-300 hover:bg-slate-800"
                >
                  Get Started Free
                </Button>
              </CardContent>
            </Card>

            <Card className="p-6 bg-gradient-to-b from-blue-500/20 to-purple-600/20 border-blue-500/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 text-xs font-semibold rounded-bl-lg">
                POPULAR
              </div>
              <CardContent className="p-0 text-center">
                <h3 className="text-2xl font-bold mb-2">Pro</h3>
                <div className="text-3xl font-bold mb-4">
                  $9<span className="text-lg text-slate-400">/month</span>
                </div>
                <ul className="text-slate-300 space-y-2 mb-6 text-left">
                  <li>• Unlimited books</li>
                  <li>• Advanced analytics & insights</li>
                  <li>• Reading goals & streaks</li>
                  <li>• Export data</li>
                  <li>• Priority support</li>
                </ul>
                <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                  Start Pro Trial
                </Button>
              </CardContent>
            </Card>

            <Card className="p-6 bg-slate-800/30 border-slate-700">
              <CardContent className="p-0 text-center">
                <h3 className="text-2xl font-bold mb-2">Team</h3>
                <div className="text-3xl font-bold mb-4">
                  $19<span className="text-lg text-slate-400">/month</span>
                </div>
                <ul className="text-slate-400 space-y-2 mb-6 text-left">
                  <li>• Everything in Pro</li>
                  <li>• Team reading challenges</li>
                  <li>• Shared libraries</li>
                  <li>• Admin dashboard</li>
                  <li>• Custom integrations</li>
                </ul>
                <Button
                  variant="outline"
                  className="w-full border-slate-600 text-slate-300 hover:bg-slate-800"
                >
                  Contact Sales
                </Button>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Demo Section */}
        <motion.div
          className="mb-20"
          variants={fadeIn}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              See It In Action
            </h2>
            <p className="text-xl text-slate-400">
              Experience the power of intelligent reading tracking
            </p>
          </div>

          <div className="space-y-8">
            <Card className="p-8 bg-gradient-to-r from-slate-800/50 to-slate-700/50 border-slate-600 backdrop-blur-sm">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold mb-6 text-center text-emerald-400">
                  📚 Your Reading Dashboard
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                      <div className="text-lg font-semibold mb-2">
                        📖 Currently Reading
                      </div>
                      <div className="text-slate-300">
                        The Seven Husbands of Evelyn Hugo
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2 mt-2">
                        <div
                          className="bg-gradient-to-r from-emerald-400 to-blue-400 h-2 rounded-full"
                          style={{ width: "67%" }}
                        ></div>
                      </div>
                      <div className="text-sm text-slate-400 mt-1">
                        67% complete • 234/350 pages
                      </div>
                    </div>

                    <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                      <div className="text-lg font-semibold mb-2">
                        🎯 2025 Reading Goal
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300">24 / 50 books</span>
                        <span className="text-emerald-400 font-semibold">
                          48%
                        </span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2 mt-2">
                        <div
                          className="bg-gradient-to-r from-emerald-400 to-blue-400 h-2 rounded-full"
                          style={{ width: "48%" }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                      <div className="text-lg font-semibold mb-2">
                        📋 TBR Queue (47 books)
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-300">
                            Project Hail Mary
                          </span>
                          <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">
                            Sci-Fi
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-300">
                            The Song of Achilles
                          </span>
                          <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded">
                            Fiction
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-300">Atomic Habits</span>
                          <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded">
                            Self-Help
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                      <div className="text-lg font-semibold mb-2">
                        🔥 Reading Streak
                      </div>
                      <div className="text-2xl font-bold text-orange-400">
                        12 days
                      </div>
                      <div className="text-sm text-slate-400">
                        Keep it up! You're on fire 🚀
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          className="mb-20"
          variants={{
            animate: {
              transition: { staggerChildren: 0.1 },
            },
          }}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              What Readers Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <Card className="p-6 bg-slate-800/30 border-slate-700 backdrop-blur-sm h-full">
                  <CardContent className="p-0">
                    <div className="text-slate-300 mb-4 italic text-lg leading-relaxed">
                      "{testimonial.quote}"
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white font-semibold">
                        {testimonial.author}
                      </span>
                      <span className="text-slate-500 text-sm">
                        {testimonial.books}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center bg-gradient-to-r from-blue-500/10 to-purple-600/10 p-12 rounded-2xl border border-blue-500/20"
          variants={fadeIn}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Ready to Transform Your Reading?
          </h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Join thousands of readers who've already discovered the joy of
            organized, goal-driven reading
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-300"
            >
              Start Your Free Trial
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-6 text-lg rounded-xl"
            >
              Schedule Demo
            </Button>
          </div>
          <p className="text-sm text-slate-400 mt-4">
            ✨ 14-day free trial • No credit card required • Cancel anytime
          </p>
        </motion.div>

        <Separator className="my-12 bg-slate-700" />

        {/* Footer */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center text-slate-400"
          variants={fadeIn}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="mb-4 md:mb-0">
            <span className="text-2xl font-bold text-white">tbrly</span>
            <span className="ml-2 text-sm">© 2025 All rights reserved</span>
          </div>
          <div className="flex space-x-8">
            <a
              href="#"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              Privacy
            </a>
            <a
              href="#"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              Terms
            </a>
            <a
              href="#"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              Support
            </a>
            <a
              href="#"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              API Docs
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
