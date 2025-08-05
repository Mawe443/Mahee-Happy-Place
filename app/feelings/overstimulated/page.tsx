import Link from "next/link"
import { ArrowLeft, Zap, Heart, Play } from "lucide-react"

export default function OverstimulatedPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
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
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Zap className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl font-dancing text-gray-800 mb-4">Feeling Overstimulated</h1>
          <p className="text-xl font-comfortaa text-gray-600">Let's find some calm in the chaos, beautiful.</p>
        </div>

        {/* Personal Message */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg mb-8">
          <Heart className="h-8 w-8 text-purple-500 mx-auto mb-6" />
          <div className="space-y-4 font-comfortaa text-gray-700 leading-relaxed">
            <p className="text-lg">
              Sweet love, I know everything feels like too much right now. The sounds, the lights, the thoughts - it's
              all overwhelming, and that's completely understandable.
            </p>
            <p>
              First, let's create some space. If you can, dim the lights, put on some soft music or noise-canceling
              headphones, and find a quiet corner. Your nervous system needs a break.
            </p>
            <p>
              Remember, it's okay to say no to things, to step away, to take care of yourself first. You're not being
              dramatic - you're being human. I'm proud of you for recognizing what you need. 💜
            </p>
          </div>
        </div>

        {/* Video Recommendation */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg">
          <h3 className="text-2xl font-dancing text-gray-800 mb-6 text-center">Gentle Reset</h3>
          <div className="bg-gradient-to-r from-purple-400 to-pink-500 rounded-2xl p-6 text-white text-center">
            <Play className="h-12 w-12 mx-auto mb-4" />
            <h4 className="text-xl font-comfortaa font-semibold mb-2">Calming Rain Sounds</h4>
            <p className="font-comfortaa mb-4">Peaceful rain sounds to help reset your overwhelmed nervous system</p>
            <a
              href="https://www.youtube.com/watch?v=mPZkdNFkNps"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-purple-600 px-6 py-3 rounded-full font-comfortaa font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Watch Video
            </a>
          </div>
        </div>

        {/* Additional Support */}
        <div className="text-center mt-8">
          <p className="font-comfortaa text-gray-600">
            Your sensitivity is not a weakness - it's a superpower that sometimes needs gentle care.
            <br />
            Take all the time you need. 💜
          </p>
        </div>
      </div>
    </div>
  )
}
