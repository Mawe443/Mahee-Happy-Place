import Link from "next/link"
import { ArrowLeft, Cloud, Heart, Play } from "lucide-react"

export default function SadPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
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
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-blue-400 to-indigo-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Cloud className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl font-dancing text-gray-800 mb-4">Feeling Sad</h1>
          <p className="text-xl font-comfortaa text-gray-600">
            Your sadness is valid, and you don't have to carry it alone.
          </p>
        </div>

        {/* Personal Message */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg mb-8">
          <Heart className="h-8 w-8 text-blue-500 mx-auto mb-6" />
          <div className="space-y-4 font-comfortaa text-gray-700 leading-relaxed">
            <p className="text-lg">
              My sweet love, I can feel your sadness even from here, and I want you to know that it's okay to feel this
              way. Sadness is not weakness - it's proof of your beautiful, caring heart.
            </p>
            <p>
              Sometimes we need to sit with our sadness for a while, to honor what we're feeling. But please remember
              that this cloud will pass, and the sun will shine on you again.
            </p>
            <p>
              You are so much stronger than you know, and you are deeply, deeply loved. I'm sending you the biggest
              virtual hug right now. Let yourself feel, but also let yourself heal. 💙
            </p>
          </div>
        </div>

        {/* Video Recommendation */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg">
          <h3 className="text-2xl font-dancing text-gray-800 mb-6 text-center">A Gentle Comfort</h3>
          <div className="bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl p-6 text-white text-center">
            <Play className="h-12 w-12 mx-auto mb-4" />
            <h4 className="text-xl font-comfortaa font-semibold mb-2">Healing Meditation for Sadness</h4>
            <p className="font-comfortaa mb-4">A gentle 10-minute meditation to bring comfort and peace</p>
            <a
              href="https://www.youtube.com/watch?v=ZToicYcHIOU"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-blue-500 px-6 py-3 rounded-full font-comfortaa font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Watch Video
            </a>
          </div>
        </div>

        {/* Additional Support */}
        <div className="text-center mt-8">
          <p className="font-comfortaa text-gray-600">
            You are not alone in this feeling. Tomorrow is a new day full of possibilities.
            <br />
            You are cherished beyond measure. 💙
          </p>
        </div>
      </div>
    </div>
  )
}
