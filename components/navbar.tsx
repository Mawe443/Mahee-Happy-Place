"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Heart, Home, Music, Palette, Brain, UtensilsIcon as UtensilsCooking, Sparkles } from "lucide-react"

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Spotify", href: "/spotify", icon: Music },
  { name: "Art", href: "/art", icon: Palette },
  { name: "Feelings", href: "/feelings", icon: Brain },
  { name: "Food", href: "/food", icon: UtensilsCooking },
  { name: "Random", href: "/random", icon: Sparkles },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <Heart className="h-6 w-6 text-pink-500" />
            <span className="font-dancing text-2xl text-pink-600">Her Happy Place</span>
          </Link>

          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    pathname === item.href
                      ? "bg-pink-100 text-pink-700"
                      : "text-gray-600 hover:bg-purple-50 hover:text-purple-600"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </div>

          {/* Mobile menu */}
          <div className="md:hidden flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`p-2 rounded-full transition-all duration-200 ${
                    pathname === item.href
                      ? "bg-pink-100 text-pink-700"
                      : "text-gray-600 hover:bg-purple-50 hover:text-purple-600"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
