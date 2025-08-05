"use client"

import { useState } from "react"
import { UtensilsIcon as UtensilsCooking, Clock, Star, Heart, Coffee, Sparkles, Zap } from "lucide-react"

const recipes = [
  {
    id: 1,
    name: "Cozy Hot Chocolate",
    description: "Rich, creamy hot chocolate with marshmallows",
    mood: "comfort",
    time: "10 min",
    difficulty: "easy",
    image: "/placeholder.svg?height=200&width=300",
    link: "#",
  },
  {
    id: 2,
    name: "Rainbow Smoothie Bowl",
    description: "Colorful and nutritious breakfast bowl",
    mood: "fun",
    time: "15 min",
    difficulty: "easy",
    image: "/placeholder.svg?height=200&width=300",
    link: "#",
  },
  {
    id: 3,
    name: "5-Minute Mug Cake",
    description: "Quick chocolate cake made in the microwave",
    mood: "quick",
    time: "5 min",
    difficulty: "easy",
    image: "/placeholder.svg?height=200&width=300",
    link: "#",
  },
  {
    id: 4,
    name: "Fusion Ramen Bowl",
    description: "Creative ramen with unique toppings",
    mood: "experimental",
    time: "30 min",
    difficulty: "medium",
    image: "/placeholder.svg?height=200&width=300",
    link: "#",
  },
  {
    id: 5,
    name: "Grilled Cheese Perfection",
    description: "The ultimate comfort food sandwich",
    mood: "comfort",
    time: "12 min",
    difficulty: "easy",
    image: "/placeholder.svg?height=200&width=300",
    link: "#",
  },
  {
    id: 6,
    name: "Cookie Dough Bites",
    description: "Safe-to-eat cookie dough treats",
    mood: "fun",
    time: "20 min",
    difficulty: "easy",
    image: "/placeholder.svg?height=200&width=300",
    link: "#",
  },
  {
    id: 7,
    name: "Avocado Toast Art",
    description: "Instagram-worthy avocado toast creations",
    mood: "quick",
    time: "8 min",
    difficulty: "easy",
    image: "/placeholder.svg?height=200&width=300",
    link: "#",
  },
  {
    id: 8,
    name: "Molecular Gastronomy Dessert",
    description: "Fun science-meets-cooking experiment",
    mood: "experimental",
    time: "45 min",
    difficulty: "hard",
    image: "/placeholder.svg?height=200&width=300",
    link: "#",
  },
]

const moods = [
  { name: "all", icon: UtensilsCooking, color: "purple" },
  { name: "comfort", icon: Heart, color: "pink" },
  { name: "fun", icon: Sparkles, color: "yellow" },
  { name: "quick", icon: Zap, color: "green" },
  { name: "experimental", icon: Coffee, color: "blue" },
]

export default function FoodPage() {
  const [selectedMood, setSelectedMood] = useState("all")

  const filteredRecipes = selectedMood === "all" ? recipes : recipes.filter((recipe) => recipe.mood === selectedMood)

  const moodColors = {
    purple: "bg-purple-500 text-white",
    pink: "bg-pink-500 text-white",
    yellow: "bg-yellow-500 text-white",
    green: "bg-green-500 text-white",
    blue: "bg-blue-500 text-white",
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-red-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <UtensilsCooking className="h-16 w-16 text-orange-500 mx-auto mb-6 floating-element" />
          <h1 className="text-5xl font-dancing text-gray-800 mb-4">Delicious Adventures</h1>
          <p className="text-xl font-comfortaa text-gray-600 max-w-2xl mx-auto">
            Easy recipes and comfort foods to satisfy any craving or mood you're in
          </p>
        </div>

        {/* Mood Filter */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg">
          <h3 className="text-lg font-comfortaa font-semibold text-gray-800 mb-4">What mood are you in?</h3>
          <div className="flex flex-wrap gap-3">
            {moods.map((mood) => {
              const Icon = mood.icon
              return (
                <button
                  key={mood.name}
                  onClick={() => setSelectedMood(mood.name)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full font-comfortaa text-sm transition-all duration-300 ${
                    selectedMood === mood.name
                      ? moodColors[mood.color as keyof typeof moodColors]
                      : "bg-white/50 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{mood.name.charAt(0).toUpperCase() + mood.name.slice(1)}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Recipes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="group bg-white/70 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={recipe.image || "/placeholder.svg"}
                  alt={recipe.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-comfortaa font-medium text-gray-700">
                  {recipe.difficulty}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-comfortaa font-semibold text-gray-800 mb-2">{recipe.name}</h3>

                <p className="text-gray-600 font-comfortaa text-sm mb-4 leading-relaxed">{recipe.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1 text-gray-500">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm font-comfortaa">{recipe.time}</span>
                  </div>

                  <div
                    className={`px-2 py-1 rounded-full text-xs font-comfortaa ${
                      recipe.mood === "comfort"
                        ? "bg-pink-100 text-pink-700"
                        : recipe.mood === "fun"
                          ? "bg-yellow-100 text-yellow-700"
                          : recipe.mood === "quick"
                            ? "bg-green-100 text-green-700"
                            : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {recipe.mood}
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-orange-400 to-pink-400 hover:from-orange-500 hover:to-pink-500 text-white py-2 rounded-xl font-comfortaa text-sm transition-all duration-300 hover:shadow-lg">
                  Get Recipe
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Cooking Tip */}
        <div className="mt-16 text-center">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <Star className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <h3 className="text-2xl font-dancing text-gray-800 mb-4">Cooking Tip of the Day</h3>
            <p className="font-comfortaa text-gray-600 leading-relaxed">
              Remember, cooking is about love and experimentation! Don't be afraid to add your own twist to any recipe.
              The best meals are made with a dash of creativity and a lot of heart. 💕
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
