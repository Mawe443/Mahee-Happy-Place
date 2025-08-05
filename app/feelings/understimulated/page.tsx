import Link from "next/link"
import { ArrowLeft, Battery, Heart, Play } from "lucide-react"

export default function UnderstimulatedPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-50">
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
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-gray-400 to-slate-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Battery className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl font-dancing text-gray-800 mb-4">Feeling Understimulated</h1>
          <p className="text-xl font-comfortaa text-gray-600">Let's add some spark back into your day, love.</p>
        </div>

        {/* Personal Message */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg mb-8">
          <Heart className="h-8 w-8 text-gray-500 mx-auto mb-6" />
          <div className="space-y-4 font-comfortaa text-gray-700 leading-relaxed">
            <p className="text-lg">
              My creative love, I can sense that restless energy in you - that feeling like you need something more,
              something to engage your brilliant mind and spirit.
            </p>
            <p>
              Boredom isn't always bad - sometimes it's your brain asking for a new challenge, a fresh perspective, or a
              creative outlet. Your mind is hungry for stimulation, and that's actually beautiful!
            </p>
            <p>
              Let's channel this energy into something wonderful. Maybe it's time to try that art project, learn
              something new, or dive into an adventure. Your curiosity is one of the things I love most about you! 🌟
            </p>
          </div>
        </div>

        {/* Video Recommendation */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg">
          <h3 className="text-2xl font-dancing text-gray-800 mb-6 text-center">Spark Your Creativity</h3>
          <div className="bg-gradient-to-r from-gray-400 to-slate-500 rounded-2xl p-6 text-white text-center">
            <Play className="h-12 w-12 mx-auto mb-4" />
            <h4 className="text-xl font-comfortaa font-semibold mb-2">Creative Challenge Ideas</h4>
            <p className="font-comfortaa mb-4">Fun, engaging activities to stimulate your mind and spark inspiration</p>
            <a
              href="https://www.youtube.com/watch?v=arj7oStGLkU"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-gray-600 px-6 py-3 rounded-full font-comfortaa font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Watch Video
            </a>
          </div>
        </div>

        {/* Additional Support */}
        <div className="text-center mt-8">
          <p className="font-comfortaa text-gray-600">
            Your need for stimulation shows your vibrant, curious spirit. Embrace it!
            <br />
            Go create something amazing! 🌟
          </p>
        </div>
      </div>
    </div>
  )
}
