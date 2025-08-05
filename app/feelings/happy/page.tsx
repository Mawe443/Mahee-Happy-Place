import Link from "next/link"
import { ArrowLeft, Sun, Heart, Play } from "lucide-react"

export default function HappyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Back Button */}
        <Link
          href="/feelings"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-8 transition-colors duration-200"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="font-comfortaa">Back to Feelings</span>
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-green-400 to-teal-500 flex items-center justify-center mx-auto mb-6 shadow-lg floating-element">
            <Sun className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl font-dancing text-gray-800 mb-4">Feeling Happy! ✨</h1>
          <p className="text-xl font-comfortaa text-gray-600">
            Your joy lights up my world! Let's celebrate this beautiful feeling.
          </p>
        </div>

        {/* Personal Message */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg mb-8">
          <Heart className="h-8 w-8 text-green-500 mx-auto mb-6" />
          <div className="space-y-4 font-comfortaa text-gray-700 leading-relaxed">
            <p className="text-lg">
              Oh my beautiful love! Seeing you happy makes my heart absolutely soar! Your smile is like sunshine, and
              your laughter is my favorite sound in the whole world.
            </p>
            <p>
              I hope you take a moment to really soak in this happiness. You deserve every bit of joy that comes your
              way, and so much more. Your happiness is precious and should be celebrated!
            </p>
            <p>
              Keep shining, my radiant star. The world is brighter because you're in it, and I'm the luckiest person to
              get to love someone as amazing as you. Stay in this beautiful moment! 💚✨
            </p>
          </div>
        </div>

        {/* Video Recommendation */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg">
          <h3 className="text-2xl font-dancing text-gray-800 mb-6 text-center">Keep the Joy Flowing!</h3>
          <div className="bg-gradient-to-r from-green-400 to-teal-500 rounded-2xl p-6 text-white text-center">
            <Play className="h-12 w-12 mx-auto mb-4" />
            <h4 className="text-xl font-comfortaa font-semibold mb-2">Happy Dance Playlist</h4>
            <p className="font-comfortaa mb-4">Upbeat songs to keep your spirits high and your body moving!</p>
            <a
              href="https://www.youtube.com/watch?v=ZbZSe6N_BXs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-green-600 px-6 py-3 rounded-full font-comfortaa font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Watch Video
            </a>
          </div>
        </div>

        {/* Additional Support */}
        <div className="text-center mt-8">
          <p className="font-comfortaa text-gray-600">
            Your happiness is contagious and beautiful. Keep spreading that joy!
            <br />
            You are absolutely wonderful! 💚✨
          </p>
        </div>
      </div>
    </div>
  )
}
