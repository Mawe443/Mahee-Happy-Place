"use client"

import { useState } from "react"
import { Sparkles, Plus, Check, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

const defaultActivities = [
  { id: 1, text: "Write a letter to your future self", completed: false },
  { id: 2, text: "Do a silly dance for 30 seconds", completed: false },
  { id: 3, text: "Color something with your eyes closed", completed: false },
  { id: 4, text: "Take a photo of something beautiful nearby", completed: false },
  { id: 5, text: "Call someone you miss and tell them you love them", completed: false },
  { id: 6, text: "Write down 5 things you're grateful for", completed: false },
  { id: 7, text: "Rearrange your room or workspace", completed: false },
  { id: 8, text: "Learn a new word in a foreign language", completed: false },
  { id: 9, text: "Make a playlist for your current mood", completed: false },
  { id: 10, text: "Do a random act of kindness", completed: false },
  { id: 11, text: "Try to draw your pet or favorite animal", completed: false },
  { id: 12, text: "Write a haiku about your day", completed: false },
  { id: 13, text: "Organize your photos from this month", completed: false },
  { id: 14, text: "Try a new hairstyle or makeup look", completed: false },
  { id: 15, text: "Watch a YouTube video about something you've never heard of", completed: false },
]

const encouragements = [
  "You're doing amazing! ✨",
  "Look at you go! 🌟",
  "You're on fire today! 🔥",
  "Such a productive star! ⭐",
  "You're absolutely wonderful! 💖",
]

export default function RandomPage() {
  const [activities, setActivities] = useState(defaultActivities)
  const [newActivity, setNewActivity] = useState("")
  const [showAddForm, setShowAddForm] = useState(false)
  const [encouragement, setEncouragement] = useState("")

  const completedCount = activities.filter((activity) => activity.completed).length
  const totalCount = activities.length

  const toggleComplete = (id: number) => {
    setActivities((prev) =>
      prev.map((activity) => (activity.id === id ? { ...activity, completed: !activity.completed } : activity)),
    )

    // Show encouragement when completing an activity
    if (!activities.find((a) => a.id === id)?.completed) {
      const randomEncouragement = encouragements[Math.floor(Math.random() * encouragements.length)]
      setEncouragement(randomEncouragement)
      setTimeout(() => setEncouragement(""), 3000)
    }
  }

  const addCustomActivity = () => {
    if (newActivity.trim()) {
      const newId = Math.max(...activities.map((a) => a.id), 0) + 1
      setActivities((prev) => [
        ...prev,
        {
          id: newId,
          text: newActivity,
          completed: false,
        },
      ])
      setNewActivity("")
      setShowAddForm(false)
    }
  }

  const shuffleActivities = () => {
    setActivities((prev) => [...prev].sort(() => Math.random() - 0.5))
  }

  const resetAll = () => {
    setActivities((prev) => prev.map((activity) => ({ ...activity, completed: false })))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-pink-50 to-purple-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <Sparkles className="h-16 w-16 text-yellow-500 mx-auto mb-6 floating-element" />
          <h1 className="text-5xl font-dancing text-gray-800 mb-4">Random Fun Things</h1>
          <p className="text-xl font-comfortaa text-gray-600 max-w-2xl mx-auto">
            When boredom strikes, here's your go-to list of delightful activities to spark joy and creativity
          </p>
        </div>

        {/* Progress & Stats */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-lg font-comfortaa font-semibold text-gray-800 mb-2">Your Progress</h3>
              <div className="flex items-center space-x-4">
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-yellow-400 to-pink-400 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
                  ></div>
                </div>
                <span className="font-comfortaa text-gray-600 text-sm">
                  {completedCount} of {totalCount}
                </span>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button onClick={shuffleActivities} variant="outline" size="sm" className="font-comfortaa bg-transparent">
                <RefreshCw className="h-4 w-4 mr-1" />
                Shuffle
              </Button>
              <Button onClick={resetAll} variant="outline" size="sm" className="font-comfortaa bg-transparent">
                Reset All
              </Button>
            </div>
          </div>

          {encouragement && (
            <div className="mt-4 text-center">
              <span className="inline-block bg-gradient-to-r from-yellow-400 to-pink-400 text-white px-4 py-2 rounded-full font-comfortaa text-sm animate-bounce">
                {encouragement}
              </span>
            </div>
          )}
        </div>

        {/* Activities List */}
        <div className="space-y-4 mb-8">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className={`bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg transition-all duration-300 ${
                activity.completed ? "opacity-75 scale-98 bg-green-50/70" : "hover:shadow-xl hover:-translate-y-1"
              }`}
            >
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => toggleComplete(activity.id)}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                    activity.completed
                      ? "bg-green-500 border-green-500 checkbox-bounce"
                      : "border-gray-300 hover:border-green-400"
                  }`}
                >
                  {activity.completed && <Check className="h-4 w-4 text-white" />}
                </button>

                <span
                  className={`flex-1 font-comfortaa text-gray-800 ${
                    activity.completed ? "line-through opacity-60" : ""
                  }`}
                >
                  {activity.text}
                </span>

                {activity.completed && (
                  <div className="text-green-500">
                    <Sparkles className="h-5 w-5" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Add New Activity */}
        <div className="text-center">
          {!showAddForm ? (
            <Button
              onClick={() => setShowAddForm(true)}
              className="bg-gradient-to-r from-yellow-500 to-pink-500 hover:from-yellow-600 hover:to-pink-600 text-white px-8 py-3 rounded-full font-comfortaa text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Your Own Activity
            </Button>
          ) : (
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg max-w-md mx-auto">
              <h3 className="text-xl font-comfortaa font-semibold text-gray-800 mb-4">Add a Fun Activity</h3>
              <input
                type="text"
                value={newActivity}
                onChange={(e) => setNewActivity(e.target.value)}
                placeholder="What fun thing should you try?"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 font-comfortaa focus:outline-none focus:ring-2 focus:ring-yellow-400"
                onKeyPress={(e) => e.key === "Enter" && addCustomActivity()}
              />
              <div className="flex space-x-3 mt-4">
                <Button
                  onClick={addCustomActivity}
                  className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-comfortaa"
                >
                  Add Activity
                </Button>
                <Button
                  onClick={() => {
                    setShowAddForm(false)
                    setNewActivity("")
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

        {/* Motivational message */}
        <div className="mt-16 text-center">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-dancing text-gray-800 mb-4">You're Amazing!</h3>
            <p className="font-comfortaa text-gray-600 leading-relaxed">
              Life is too short to be bored! Every small activity you complete is a little victory. You're creating
              beautiful moments and memories, one silly dance and creative moment at a time. Keep being your wonderful,
              spontaneous self! 🌟
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
