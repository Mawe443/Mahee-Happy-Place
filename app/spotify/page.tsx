"use client"

import { useState } from "react"
import { Music, Play, Heart, User } from "lucide-react"
import { Button } from "@/components/ui/button"

const mockPlaylists = [
  { name: "Chill Vibes", tracks: 47, mood: "calm", color: "from-blue-400 to-teal-400" },
  { name: "Happy Beats", tracks: 32, mood: "happy", color: "from-yellow-400 to-orange-400" },
  { name: "Late Night Feels", tracks: 28, mood: "melancholy", color: "from-purple-400 to-indigo-400" },
  { name: "Workout Energy", tracks: 55, mood: "energetic", color: "from-red-400 to-pink-400" },
]

const recommendedPlaylists = [
  {
    name: "Indie Folk Favorites",
    description: "Based on your love for acoustic vibes",
    color: "from-green-400 to-emerald-400",
  },
  { name: "Cozy Coffee Shop", description: "Perfect for your morning routine", color: "from-amber-400 to-orange-400" },
  { name: "Dreamy Pop", description: "Ethereal sounds for daydreaming", color: "from-pink-400 to-rose-400" },
]

export default function SpotifyPage() {
  const [isConnected, setIsConnected] = useState(false)
  const [currentMood, setCurrentMood] = useState<string>("calm")

  const moodColors = {
    calm: "from-blue-50 to-teal-50",
    happy: "from-yellow-50 to-orange-50",
    melancholy: "from-purple-50 to-indigo-50",
    energetic: "from-red-50 to-pink-50",
  }

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${moodColors[currentMood as keyof typeof moodColors]} transition-all duration-1000`}
    >
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <Music className="h-16 w-16 text-green-500 mx-auto mb-6 floating-element" />
          <h1 className="text-5xl font-dancing text-gray-800 mb-4">Your Music Space</h1>
          <p className="text-xl font-comfortaa text-gray-600 max-w-2xl mx-auto">
            Connect with Spotify to see your playlists and discover new music that matches your mood
          </p>
        </div>

        {!isConnected ? (
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 text-center shadow-lg max-w-md mx-auto">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Music className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-2xl font-comfortaa font-semibold text-gray-800 mb-4">Connect to Spotify</h2>
            <p className="text-gray-600 font-comfortaa mb-6">
              Link your Spotify account to see your personal playlists and get mood-based recommendations
            </p>
            <Button
              onClick={() => setIsConnected(true)}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-comfortaa text-lg"
            >
              Connect with Spotify
            </Button>
          </div>
        ) : (
          <div className="space-y-12">
            {/* User Profile */}
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center">
                  <User className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-comfortaa font-semibold text-gray-800">Welcome back, Beautiful! 💕</h2>
                  <p className="text-gray-600 font-comfortaa">Ready to discover some amazing music?</p>
                </div>
              </div>
            </div>

            {/* Your Playlists */}
            <div>
              <h2 className="text-3xl font-dancing text-gray-800 mb-8">Your Playlists</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {mockPlaylists.map((playlist, index) => (
                  <div
                    key={playlist.name}
                    className="group bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                    onClick={() => setCurrentMood(playlist.mood)}
                  >
                    <div
                      className={`w-full h-32 rounded-xl bg-gradient-to-r ${playlist.color} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300`}
                    >
                      <Play className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="font-comfortaa font-semibold text-gray-800 mb-2">{playlist.name}</h3>
                    <p className="text-sm text-gray-600 font-comfortaa">{playlist.tracks} tracks</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended for You */}
            <div>
              <h2 className="text-3xl font-dancing text-gray-800 mb-8">Made Just For You</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recommendedPlaylists.map((playlist, index) => (
                  <div
                    key={playlist.name}
                    className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
                  >
                    <div
                      className={`w-full h-24 rounded-xl bg-gradient-to-r ${playlist.color} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300`}
                    >
                      <Heart className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-comfortaa font-semibold text-gray-800 mb-2">{playlist.name}</h3>
                    <p className="text-sm text-gray-600 font-comfortaa">{playlist.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Mood Selector */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-comfortaa font-semibold text-gray-800 mb-4">Change the Vibe</h3>
              <div className="flex flex-wrap gap-3">
                {Object.keys(moodColors).map((mood) => (
                  <button
                    key={mood}
                    onClick={() => setCurrentMood(mood)}
                    className={`px-4 py-2 rounded-full font-comfortaa text-sm transition-all duration-300 ${
                      currentMood === mood
                        ? "bg-purple-500 text-white shadow-lg"
                        : "bg-white/50 text-gray-600 hover:bg-purple-100"
                    }`}
                  >
                    {mood.charAt(0).toUpperCase() + mood.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
