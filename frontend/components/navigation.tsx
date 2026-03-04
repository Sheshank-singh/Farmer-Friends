"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Leaf, ChevronDown, Menu, X } from "lucide-react"
import { ModeToggle } from "./ui/mode-toggle"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const navItems = [
    { href: "/", label: "Home" },
  ]

  const recommendationItems = [
    { href: "/crop-recommendation", label: "Crop Yield Prediction" },
    { href: "/soil-crop-recommendation", label: "Soil Based Crop Recommendation" },
    { href: "/fertilizer-recommendation", label: "Fertilizer Recommendation" },
  ]

  const forecastItems = [
    { href: "/weather-forecast", label: "Weather Forecast" },
    { href: "/market-forecast", label: "Market Forecast" },
  ]

  return (
    <header className="sticky top-4 z-50 mx-4 sm:mx-6 lg:mx-8 mb-8 mt-4 transition-all duration-300">
      <div className="glass-card rounded-2xl md:rounded-full border border-white/20 dark:border-emerald-800/30 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgba(2,44,34,0.3)] px-4 sm:px-6 lg:px-10 bg-white/70 dark:bg-[#022c22]/70 backdrop-blur-xl">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <h1 className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 tracking-tight cursor-pointer flex items-center group">
                <Leaf className="w-7 h-7 mr-2 group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300" />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300">Cropix</span>
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-all duration-300 px-3 py-2 rounded-full ${pathname === item.href
                  ? "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/30"
                  : "text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-emerald-900/10"
                  }`}
              >
                {item.label}
              </Link>
            ))}

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-sm font-semibold transition-all duration-300 px-3 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-emerald-900/10">
                Recommendations <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="glass-card rounded-2xl p-2 border border-white/20 dark:border-emerald-800/30 bg-white/90 dark:bg-[#022c22]/90">
                {recommendationItems.map((item) => (
                  <DropdownMenuItem key={item.href} className="rounded-xl focus:bg-emerald-50 focus:text-emerald-700 dark:focus:bg-emerald-900/40 dark:focus:text-emerald-300 cursor-pointer">
                    <Link href={item.href} className="block w-full text-sm font-medium p-1">
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-sm font-semibold transition-all duration-300 px-3 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-emerald-900/10">
                Forecasts <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="glass-card rounded-2xl p-2 border border-white/20 dark:border-emerald-800/30 bg-white/90 dark:bg-[#022c22]/90">
                {forecastItems.map((item) => (
                  <DropdownMenuItem key={item.href} className="rounded-xl focus:bg-emerald-50 focus:text-emerald-700 dark:focus:bg-emerald-900/40 dark:focus:text-emerald-300 cursor-pointer">
                    <Link href={item.href} className="block w-full text-sm font-medium p-1">
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              href="/disease-detection"
              className={`text-sm font-semibold transition-all duration-300 px-3 py-2 rounded-full ${pathname === "/disease-detection"
                ? "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/30"
                : "text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-emerald-900/10"
                }`}
            >
              Disease Detection
            </Link>

            <div className="pl-2 border-l border-slate-200 dark:border-emerald-800/40">
              <ModeToggle />
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <ModeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-emerald-900/30 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-slate-200/50 dark:border-emerald-800/30 py-4 pb-6 px-2">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`font-semibold transition-colors px-4 py-3 rounded-xl ${pathname === item.href
                    ? "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/30"
                    : "text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-emerald-900/10"
                    }`}
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-2 border-t border-slate-100 dark:border-emerald-800/20 my-2" />
              <div className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Recommendations
              </div>

              {recommendationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`font-medium transition-colors px-4 py-3 rounded-xl pl-8 ${pathname === item.href
                    ? "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/30"
                    : "text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-emerald-900/10"
                    }`}
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-2 border-t border-slate-100 dark:border-emerald-800/20 my-2" />
              <div className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Forecasts & Tools
              </div>

              {forecastItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`font-medium transition-colors px-4 py-3 rounded-xl pl-8 ${pathname === item.href
                    ? "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/30"
                    : "text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-emerald-900/10"
                    }`}
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="/disease-detection"
                onClick={() => setIsOpen(false)}
                className={`font-medium transition-colors px-4 py-3 rounded-xl pl-8 ${pathname === "/disease-detection"
                  ? "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/30"
                  : "text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-emerald-900/10"
                  }`}
              >
                Disease Detection
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
