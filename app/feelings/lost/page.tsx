import Link from "next/link"
import { ArrowLeft, HelpCircle, Heart, Play } from "lucide-react"

export default function LostPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50">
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
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-teal-400 to-cyan-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
            <HelpCircle className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl font-dancing text-gray-800 mb-4">Feeling Lost</h1>
          <p className="text-xl font-comfortaa text-gray-600">
            It's okay not to have all the answers right now, beautiful.
          </p>
        </div>

        {/* Personal Message */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg mb-8">
          <Heart className="h-8 w-8 text-teal-500 mx-auto mb-6" />
          <div className="space-y-4 font-comfortaa text-gray-700 leading-relaxed">
            <p className="text-lg">
              My precious love, I know you're feeling uncertain right now, like you're wandering in a fog without a
              clear direction. That feeling of being lost can be so overwhelming and scary.
            </p>
            <p>
              But here's what I want you to know: being lost doesn't mean you're broken or failing. Sometimes we need to
              wander to find new paths. Sometimes being lost is just life's way of preparing us for a beautiful new
              chapter.
            </p>
            <p>
              You don't have to have it all figured out right now. Take it one day, one breath, one small step at a
              time. You are exactly where you need to be, even if it doesn't feel like it. I believe in you completely.
              💙
            </p>
          </div>
        </div>

        {/* Video Recommendation */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg">
          <h3 className="text-2xl font-dancing text-gray-800 mb-6 text-center">Finding Your Way</h3>
          <div className="bg-gradient-to-r from-teal-400 to-cyan-500 rounded-2xl p-6 text-white text-center">
            <Play className="h-12 w-12 mx-auto mb-4" />
            <h4 className="text-xl font-comfortaa font-semibold mb-2">Guided Self-Discovery</h4>
            <p className="font-comfortaa mb-4">A gentle meditation to help you reconnect with your inner compass</p>
            <a
              href="https://www.youtube.com/watch?v=inpok4MKVLM"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-teal-600 px-6 py-3 rounded-full font-comfortaa font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Watch Video
            </a>
          </div>
        </div>

        {/* Additional Support */}
        <div className="text-center mt-8">
          <p className="font-comfortaa text-gray-600">
            Not all who wander are lost, and even when you are, you'll find your way.
            <br />
            You are stronger and more capable than you know. 💙
          </p>
        </div>
      </div>
    </div>
  )
}
