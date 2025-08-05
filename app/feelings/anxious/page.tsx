import Link from "next/link"
import { ArrowLeft, Heart, Play } from "lucide-react"

export default function AnxiousPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-amber-50">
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
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-yellow-400 to-amber-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Heart className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl font-dancing text-gray-800 mb-4">Feeling Anxious</h1>
          <p className="text-xl font-comfortaa text-gray-600">Take a deep breath. You're safe, and this will pass.</p>
        </div>

        {/* Personal Message */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg mb-8">
          <Heart className="h-8 w-8 text-yellow-500 mx-auto mb-6" />
          <div className="space-y-4 font-comfortaa text-gray-700 leading-relaxed">
            <p className="text-lg">
              Beautiful, I know your mind is racing right now, and your heart might be beating fast. First, let's
              breathe together - in for 4, hold for 4, out for 4.
            </p>
            <p>
              Anxiety lies to us sometimes, making mountains out of molehills. But you are stronger than your anxiety,
              and you have overcome worried thoughts before.
            </p>
            <p>
              Ground yourself in this moment: You are here, you are safe, you are loved. Name 5 things you can see, 4
              things you can touch, 3 things you can hear. You've got this, my love. 💛
            </p>
          </div>
        </div>

        {/* Video Recommendation */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg">
          <h3 className="text-2xl font-dancing text-gray-800 mb-6 text-center">Calm Your Mind</h3>
          <div className="bg-gradient-to-r from-yellow-400 to-amber-500 rounded-2xl p-6 text-white text-center">
            <Play className="h-12 w-12 mx-auto mb-4" />
            <h4 className="text-xl font-comfortaa font-semibold mb-2">Anxiety Relief Breathing</h4>
            <p className="font-comfortaa mb-4">A proven 4-7-8 breathing technique to calm anxiety</p>
            <a
              href="https://www.youtube.com/watch?v=YRPh_GaiL8s"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-yellow-600 px-6 py-3 rounded-full font-comfortaa font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Watch Video
            </a>
          </div>
        </div>

        {/* Additional Support */}
        <div className="text-center mt-8">
          <p className="font-comfortaa text-gray-600">
            This anxious feeling is temporary. You are capable, you are strong, and you are loved.
            <br />
            One breath at a time. 💛
          </p>
        </div>
      </div>
    </div>
  )
}
