"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import dynamic from 'next/dynamic';

const MotionDiv = dynamic(() => import('framer-motion').then(mod => mod.motion.div), { ssr: false });
const MotionH1 = dynamic(() => import('framer-motion').then(mod => mod.motion.h1), { ssr: false });
const MotionSpan = dynamic(() => import('framer-motion').then(mod => mod.motion.span), { ssr: false });
const MotionP = dynamic(() => import('framer-motion').then(mod => mod.motion.p), { ssr: false });
const MotionFooter = dynamic(() => import('framer-motion').then(mod => mod.motion.footer), { ssr: false });

import { Sprout, TestTube, Camera, CloudSun, Leaf, Sun, Droplets, TrendingUp } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-emerald-50/30 to-teal-50/50 dark:from-[#022c22] dark:via-[#064e3b]/80 dark:to-[#022c22] selection:bg-primary/30 text-foreground">
      <Navigation />

      <main className="relative overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <MotionDiv
            className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-400/10 blur-[120px] dark:bg-emerald-500/10"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <MotionDiv
            className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full bg-amber-400/10 blur-[120px] dark:bg-amber-500/10"
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Floating authentic elements */}
          <MotionDiv
            className="absolute top-32 right-[15%] w-16 h-16 text-emerald-500/20 dark:text-emerald-400/20"
            animate={{ rotate: [0, 360], y: [-15, 15, -15], x: [-10, 10, -10] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          >
            <Leaf className="w-full h-full" />
          </MotionDiv>

          <MotionDiv
            className="absolute top-52 left-[10%] w-10 h-10 text-amber-500/20 dark:text-amber-400/20"
            animate={{ rotate: [360, 0], y: [-10, 10, -10] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <Sun className="w-full h-full" />
          </MotionDiv>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <MotionDiv
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <MotionDiv
              className="inline-flex items-center gap-2 glass-card px-5 py-2.5 rounded-full mb-8 shadow-sm border border-emerald-500/20 dark:border-emerald-400/20 text-emerald-800 dark:text-emerald-200"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Sprout className="w-4 h-4 animate-gentle-sway text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm font-semibold tracking-wide uppercase">AI-Powered Agriculture</span>
            </MotionDiv>

            <MotionH1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-8 tracking-tight text-balance"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Smarter Farming <br className="hidden sm:block" />
              <MotionSpan
                className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300 pb-2"
              >
                Starts Here
                <MotionDiv
                  className="absolute bottom-0 left-0 right-0 h-3 bg-emerald-400/30 dark:bg-emerald-500/30 -z-10 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
                />
              </MotionSpan>
            </MotionH1>

            <MotionP
              className="text-xl sm:text-2xl text-slate-600 dark:text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Cropix helps you find the best crops, detect diseases, predict markets, and plan ahead with{" "}
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">AI-powered insights</span> for sustainable agriculture.
            </MotionP>

            <MotionDiv
              className="flex flex-col sm:flex-row gap-6 justify-center items-center relative z-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <Link href="#model-boxes">
                <Button
                  size="lg"
                  className="bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white px-8 py-7 text-lg font-semibold rounded-2xl shadow-[0_0_40px_-10px_rgba(16,185,129,0.5)] hover:shadow-[0_0_60px_-15px_rgba(16,185,129,0.7)] transition-all duration-300 hover:-translate-y-1"
                >
                  <span className="flex items-center gap-3">
                    <Sprout className="w-6 h-6" />
                    Explore Tools
                  </span>
                </Button>
              </Link>

              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm sm:text-base font-medium">
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] animate-pulse" />
                Free & accessible to everyone
              </div>
            </MotionDiv>
          </MotionDiv>

          {/* Model Boxes Section */}
          <MotionDiv
            id="model-boxes"
            className="mt-32 sm:mt-40 relative z-10"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-800 dark:text-slate-100">Agricultural Intelligence Suite</h2>
              <p className="text-slate-600 dark:text-slate-400">Everything you need to optimize your farm's performance.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 cursor-default">
              {[
                {
                  icon: Sprout,
                  title: "Crop Yield Prediction",
                  description: "Forecast your harvest yields based on precise environmental factors and historical data.",
                  gradient: "from-emerald-500/10",
                  bgGlow: "bg-emerald-500/10 dark:bg-emerald-400/10 group-hover:bg-emerald-500/20",
                  iconBg: "bg-emerald-100 dark:bg-emerald-900/40",
                  iconColor: "text-emerald-600 dark:text-emerald-400",
                  iconBorder: "border-emerald-200 dark:border-emerald-800/50",
                  hoverText: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
                  delay: 0,
                  href: "/crop-recommendation",
                },
                {
                  icon: TestTube,
                  title: "Fertilizer Guidance",
                  description: "Get tailored nutrient recommendations to maximize growth while preserving soil health.",
                  gradient: "from-amber-500/10",
                  bgGlow: "bg-amber-500/10 dark:bg-amber-400/10 group-hover:bg-amber-500/20",
                  iconBg: "bg-amber-100 dark:bg-amber-900/40",
                  iconColor: "text-amber-600 dark:text-amber-400",
                  iconBorder: "border-amber-200 dark:border-amber-800/50",
                  hoverText: "group-hover:text-amber-600 dark:group-hover:text-amber-400",
                  delay: 0.1,
                  href: "/fertilizer-recommendation",
                },
                {
                  icon: Camera,
                  title: "Disease Detection",
                  description: "Instantly identify plant diseases from photos and receive actionable treatment plans.",
                  gradient: "from-rose-500/10",
                  bgGlow: "bg-rose-500/10 dark:bg-rose-400/10 group-hover:bg-rose-500/20",
                  iconBg: "bg-rose-100 dark:bg-rose-900/40",
                  iconColor: "text-rose-600 dark:text-rose-400",
                  iconBorder: "border-rose-200 dark:border-rose-800/50",
                  hoverText: "group-hover:text-rose-600 dark:group-hover:text-rose-400",
                  delay: 0.2,
                  href: "/disease-detection",
                },
                {
                  icon: CloudSun,
                  title: "Weather Forecast",
                  description: "Plan your farming activities with hyper-local, highly accurate weather predictions.",
                  gradient: "from-sky-500/10",
                  bgGlow: "bg-sky-500/10 dark:bg-sky-400/10 group-hover:bg-sky-500/20",
                  iconBg: "bg-sky-100 dark:bg-sky-900/40",
                  iconColor: "text-sky-600 dark:text-sky-400",
                  iconBorder: "border-sky-200 dark:border-sky-800/50",
                  hoverText: "group-hover:text-sky-600 dark:group-hover:text-sky-400",
                  delay: 0.3,
                  href: "/weather-forecast",
                },
                {
                  icon: Leaf,
                  title: "Soil Crop Match",
                  description: "Discover the most profitable and thriving crops specifically for your soil profile.",
                  gradient: "from-lime-500/10",
                  bgGlow: "bg-lime-500/10 dark:bg-lime-400/10 group-hover:bg-lime-500/20",
                  iconBg: "bg-lime-100 dark:bg-lime-900/40",
                  iconColor: "text-lime-600 dark:text-lime-400",
                  iconBorder: "border-lime-200 dark:border-lime-800/50",
                  hoverText: "group-hover:text-lime-600 dark:group-hover:text-lime-400",
                  delay: 0.4,
                  href: "/soil-crop-recommendation",
                },
                {
                  icon: TrendingUp,
                  title: "Market Insights",
                  description: "Stay ahead of the curve with AI-driven market price forecasts and trends.",
                  gradient: "from-indigo-500/10",
                  bgGlow: "bg-indigo-500/10 dark:bg-indigo-400/10 group-hover:bg-indigo-500/20",
                  iconBg: "bg-indigo-100 dark:bg-indigo-900/40",
                  iconColor: "text-indigo-600 dark:text-indigo-400",
                  iconBorder: "border-indigo-200 dark:border-indigo-800/50",
                  hoverText: "group-hover:text-indigo-600 dark:group-hover:text-indigo-400",
                  delay: 0.5,
                  href: "/market-forecast",
                },
              ].map((feature, index) => (
                <Link href={feature.href} key={index} className="block group">
                  <MotionDiv
                    className="glass-card relative p-8 rounded-[2rem] h-full overflow-hidden transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: feature.delay }}
                    whileHover={{ y: -8, scale: 1.02 }}
                  >
                    {/* Hover Gradient Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/0 dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Glow effect matching the icon color */}
                    <div className={`absolute -right-10 -top-10 w-40 h-40 rounded-full blur-3xl transition-colors duration-500 ${feature.bgGlow}`} />

                    <div className="relative z-10 flex flex-col h-full">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm border transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${feature.iconBg} ${feature.iconColor} ${feature.iconBorder}`}>
                        <feature.icon className="w-7 h-7" />
                      </div>

                      <h3 className={`text-xl font-bold text-slate-800 dark:text-slate-100 mb-3 transition-colors duration-300 ${feature.hoverText}`}>
                        {feature.title}
                      </h3>

                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm flex-grow">
                        {feature.description}
                      </p>

                      <div className="mt-6 flex items-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                        Launch Tool <span className="ml-1">→</span>
                      </div>
                    </div>
                  </MotionDiv>
                </Link>
              ))}
            </div>
          </MotionDiv>
        </div>

        {/* How Cropix Works Section */}
        <section className="relative py-24 sm:py-32 border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-[#022c22]/50 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <MotionDiv
              className="text-center mb-20"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-800 dark:text-slate-100 mb-6">How Cropix Works</h2>
              <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                Cropix harnesses the power of advanced AI, utilizing models trained on vast agricultural datasets to deliver accurate recommendations and foresight.
              </p>
            </MotionDiv>

            <div className="grid md:grid-cols-2 gap-16 items-center">
              <MotionDiv
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div className="glass-card p-8 rounded-3xl group hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-xl font-bold">1</span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">Data-Driven Insights</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    By analyzing historical crop yields, precise soil composition, and hyper-local weather patterns, Cropix builds a comprehensive understanding of your farm's unique environment.
                  </p>
                </div>
              </MotionDiv>

              <MotionDiv
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-8"
              >
                <div className="glass-card p-8 rounded-3xl group hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-xl font-bold">2</span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">Advanced AI Models</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    Our platform learns from complex patterns to predict outcomes. From instantly identifying plant diseases via uploaded photos to perfectly tailoring fertilizer advice.
                  </p>
                </div>
              </MotionDiv>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative border-t border-slate-200/50 dark:border-slate-800/50 bg-white dark:bg-[#022c22] pt-16 pb-8 overflow-hidden">
        {/* Subtle background element in footer */}
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-500/5 dark:bg-emerald-400/5 rounded-tl-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6 cursor-default">
                <Leaf className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                <h3 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">Cropix</h3>
              </div>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Empowering farmers worldwide with bleeding-edge AI to make smarter, more sustainable, and highly profitable agricultural decisions.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6">Quick Links</h4>
              <ul className="space-y-4">
                <li><Link href="#model-boxes" className="text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 font-medium transition-colors">Our Tools</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6">Ready to Grow?</h4>
              <Link href="#model-boxes">
                <Button className="w-full bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-900/60 dark:hover:bg-emerald-800 text-emerald-800 dark:text-emerald-100 font-bold py-6 rounded-xl transition-all shadow-sm hover:shadow-md border border-emerald-200 dark:border-emerald-800">
                  Get Started for Free
                </Button>
              </Link>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-200 dark:border-slate-800/80 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} Cropix. Crafted with <span className="text-emerald-500 saturate-150">🌱</span> for farmers everywhere.
          </div>
        </div>
      </footer>
    </div>
  )
}
