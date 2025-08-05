"use client"

import { useState } from "react"
import { Palette, Plus, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const artIdeas = [
  { id: 1, title: "Paint a sunset with watercolors", category: "painting", difficulty: "easy" },
  { id: 2, title: "Sketch your favorite coffee mug", category: "drawing", difficulty: "easy" },
  { id: 3, title: "Crochet a small flower", category: "crochet", difficulty: "medium" },
  { id: 4, title: "Design a tattoo for your best friend", category: "design", difficulty: "medium" },
  { id: 5, title: "Create a mood board for your dream room", category: "design", difficulty: "easy" },
  { id: 6, title: "Draw your hands in different positions", category: "drawing", difficulty: "hard" },
  { id: 7, title: "Paint abstract emotions on canvas", category: "painting", difficulty: "medium" },
  { id: 8, title: "Crochet a cozy scarf", category: "crochet", difficulty: "hard" },
  { id: 9, title: "Design a logo for your imaginary café", category: "design", difficulty: "medium" },
  { id: 10, title: "Sketch the view from your window", category: "drawing", difficulty: "easy" },
  { id: 11, title: "Paint your favorite flower in detail", category: "painting", difficulty: "medium" },
  { id: 12, title: "Create a friendship bracelet pattern", category: "crochet", difficulty: "easy" },
]

const categories = ["all", "drawing", "painting", "crochet", "design"]
const difficulties = ["all", "easy", "medium", "hard"]

export default function ArtPage() {
  const [completedIdeas, setCompletedIdeas] = useState<number[]>([])
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")
  const [customIdeas, setCustomIdeas] = useState<
    Array<{ id: number; title: string; category: string; difficulty: string }>
  >([])
  const [newIdea, setNewIdea] = useState("")
  const [showAddForm, setShowAddForm] = useState(false)
  const [newIdeaCategory, setNewIdeaCategory] = useState("drawing")
  const [newIdeaDifficulty, setNewIdeaDifficulty] = useState("easy")

  const toggleComplete = (id: number) => {
    setCompletedIdeas((prev) => (prev.includes(id) ? prev.filter((ideaId) => ideaId !== id) : [...prev, id]))
  }

  const addCustomIdea = () => {
    if (newIdea.trim()) {
      const id = Date.now()
      setCustomIdeas((prev) => [
        ...prev,
        {
          id,
          title: newIdea,
          category: newIdeaCategory,
          difficulty: newIdeaDifficulty,
        },
      ])
      setNewIdea("")
      setNewIdeaCategory("drawing")
      setNewIdeaDifficulty("easy")
      setShowAddForm(false)
    }
  }

  const deleteAllCustomIdeas = () => {
    setCustomIdeas([])
    // Also remove any completed custom ideas from the completedIdeas array
    const customIdeaIds = customIdeas.map((idea) => idea.id)
    setCompletedIdeas((prev) => prev.filter((id) => !customIdeaIds.includes(id)))
  }

  const allIdeas = [...artIdeas, ...customIdeas]

  const filteredIdeas = allIdeas.filter((idea) => {
    const categoryMatch = selectedCategory === "all" || idea.category === selectedCategory
    const difficultyMatch = selectedDifficulty === "all" || idea.difficulty === selectedDifficulty
    return categoryMatch && difficultyMatch
  })

  const difficultyColors = {
    easy: "bg-green-100 text-green-700",
    medium: "bg-yellow-100 text-yellow-700",
    hard: "bg-red-100 text-red-700",
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <Palette className="h-16 w-16 text-purple-500 mx-auto mb-6 floating-element" />
          <h1 className="text-5xl font-dancing text-gray-800 mb-4">Creative Corner</h1>
          <p className="text-xl font-comfortaa text-gray-600 max-w-2xl mx-auto">
            Your personal collection of artistic adventures waiting to be explored
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-comfortaa font-medium text-gray-700 mb-2">Category</label>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full font-comfortaa text-sm transition-all duration-300 ${
                      selectedCategory === category
                        ? "bg-purple-500 text-white shadow-lg"
                        : "bg-white/50 text-gray-600 hover:bg-purple-100"
                    }`}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-comfortaa font-medium text-gray-700 mb-2">Difficulty</label>
              <div className="flex flex-wrap gap-2">
                {difficulties.map((difficulty) => (
                  <button
                    key={difficulty}
                    onClick={() => setSelectedDifficulty(difficulty)}
                    className={`px-4 py-2 rounded-full font-comfortaa text-sm transition-all duration-300 ${
                      selectedDifficulty === difficulty
                        ? "bg-pink-500 text-white shadow-lg"
                        : "bg-white/50 text-gray-600 hover:bg-pink-100"
                    }`}
                  >
                    {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg">
          <h3 className="text-xl font-comfortaa font-semibold text-gray-800 mb-4">Your Progress</h3>
          <div className="flex items-center space-x-4">
            <div className="flex-1 bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-purple-400 to-pink-400 h-3 rounded-full transition-all duration-500"
                style={{ width: `${(completedIdeas.length / allIdeas.length) * 100}%` }}
              ></div>
            </div>
            <span className="font-comfortaa text-gray-600">
              {completedIdeas.length} of {allIdeas.length} completed
            </span>
          </div>
        </div>

        {/* Art Ideas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredIdeas.map((idea) => (
            <div
              key={idea.id}
              className={`bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg transition-all duration-300 ${
                completedIdeas.includes(idea.id) ? "opacity-60 scale-95" : "hover:shadow-xl hover:-translate-y-1"
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3
                    className={`font-comfortaa font-medium text-gray-800 mb-2 ${
                      completedIdeas.includes(idea.id) ? "line-through" : ""
                    }`}
                  >
                    {idea.title}
                  </h3>
                  <div className="flex space-x-2">
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-comfortaa">
                      {idea.category}
                    </span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-comfortaa ${difficultyColors[idea.difficulty as keyof typeof difficultyColors]}`}
                    >
                      {idea.difficulty}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => toggleComplete(idea.id)}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                    completedIdeas.includes(idea.id)
                      ? "bg-green-500 border-green-500 checkbox-bounce"
                      : "border-gray-300 hover:border-green-400"
                  }`}
                >
                  {completedIdeas.includes(idea.id) && <Check className="h-4 w-4 text-white" />}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add New Idea */}
        <div className="text-center space-y-4">
          {customIdeas.length > 0 && (
            <Button
              onClick={deleteAllCustomIdeas}
              variant="outline"
              className="bg-red-50 hover:bg-red-100 text-red-600 border-red-200 hover:border-red-300 px-6 py-2 rounded-full font-comfortaa"
            >
              Delete All My Ideas ({customIdeas.length})
            </Button>
          )}

          {!showAddForm ? (
            <Button
              onClick={() => setShowAddForm(true)}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-3 rounded-full font-comfortaa text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add New Idea
            </Button>
          ) : (
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg max-w-md mx-auto">
              <h3 className="text-xl font-comfortaa font-semibold text-gray-800 mb-4">Add Your Own Idea</h3>

              <div className="space-y-4">
                <input
                  type="text"
                  value={newIdea}
                  onChange={(e) => setNewIdea(e.target.value)}
                  placeholder="What would you like to create?"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 font-comfortaa focus:outline-none focus:ring-2 focus:ring-purple-400"
                  onKeyPress={(e) => e.key === "Enter" && addCustomIdea()}
                />

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-comfortaa font-medium text-gray-700 mb-2">Category</label>
                    <select
                      value={newIdeaCategory}
                      onChange={(e) => setNewIdeaCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 font-comfortaa focus:outline-none focus:ring-2 focus:ring-purple-400"
                    >
                      <option value="drawing">Drawing</option>
                      <option value="painting">Painting</option>
                      <option value="crochet">Crochet</option>
                      <option value="design">Design</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-comfortaa font-medium text-gray-700 mb-2">Difficulty</label>
                    <select
                      value={newIdeaDifficulty}
                      onChange={(e) => setNewIdeaDifficulty(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 font-comfortaa focus:outline-none focus:ring-2 focus:ring-purple-400"
                    >
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <Button
                  onClick={addCustomIdea}
                  className="flex-1 bg-purple-500 hover:bg-purple-600 text-white font-comfortaa"
                >
                  Add Idea
                </Button>
                <Button
                  onClick={() => {
                    setShowAddForm(false)
                    setNewIdea("")
                    setNewIdeaCategory("drawing")
                    setNewIdeaDifficulty("easy")
                  }}
                  variant="outline"
                  className="flex-1 font-comfortaa"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
