import Link from "next/link"
import { ArrowLeft, Zap, Heart, Play } from "lucide-react"

export default function AngryPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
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
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-red-400 to-orange-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Zap className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl font-dancing text-gray-800 mb-4">Feeling Angry</h1>
          <p className="text-xl font-comfortaa text-gray-600">
            It's okay to feel this way, beautiful. Let's work through it together.
          </p>
        </div>

        {/* Personal Message */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg mb-8">
          <Heart className="h-8 w-8 text-red-500 mx-auto mb-6" />
          <div className="space-y-4 font-comfortaa text-gray-700 leading-relaxed">
            <p className="text-lg">
              Hey love, I know you're feeling angry right now, and that's completely valid. Your feelings matter, and
              it's important to acknowledge them rather than push them away.
            </p>
            <p>
              Remember that anger is often a secondary emotion - sometimes it's masking hurt, frustration, or feeling
              unheard. Take a deep breath with me. You are safe, you are loved, and this feeling will pass.
            </p>
            <p>
              I believe in your strength to work through this. You've overcome challenges before, and you'll get through
              this too. I'm here with you, even when we're apart. 💕
            </p>
          </div>
        </div>

        {/* Video Recommendation */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg">
          <h3 className="text-2xl font-dancing text-gray-800 mb-6 text-center">Something to Help You Feel Better</h3>
          <div className="bg-gradient-to-r from-red-400 to-orange-500 rounded-2xl p-6 text-white text-center">
            <Play className="h-12 w-12 mx-auto mb-4" />
            <h4 className="text-xl font-comfortaa font-semibold mb-2">Guided Breathing for Anger</h4>
            <p className="font-comfortaa mb-4">A calming 5-minute breathing exercise to help release tension</p>
            <a
              href="https://www.youtube.com/watch?v=YRPh_GaiL8s"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-red-500 px-6 py-3 rounded-full font-comfortaa font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Watch Video
            </a>
          </div>
        </div>

        {/* Additional Support */}
        <div className="text-center mt-8">
          <p className="font-comfortaa text-gray-600">
            Remember: It's okay to feel angry. You're human, and all your emotions are valid.
            <br />
            You are loved exactly as you are. ❤️
          </p>
        </div>
      </div>
    </div>
  )
}
