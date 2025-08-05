import Link from "next/link"
import { ArrowLeft, Clock, Heart, Play } from "lucide-react"

export default function NostalgicPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-50">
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
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-violet-400 to-purple-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Clock className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl font-dancing text-gray-800 mb-4">Feeling Nostalgic</h1>
          <p className="text-xl font-comfortaa text-gray-600">Those sweet memories are calling to you, aren't they?</p>
        </div>

        {/* Personal Message */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg mb-8">
          <Heart className="h-8 w-8 text-violet-500 mx-auto mb-6" />
          <div className="space-y-4 font-comfortaa text-gray-700 leading-relaxed">
            <p className="text-lg">
              Oh, my sentimental love, I can feel you getting lost in those beautiful memories. There's something so
              bittersweet about nostalgia, isn't there?
            </p>
            <p>
              It's wonderful that you have such precious memories to look back on - they're proof of all the love, joy,
              and beautiful moments you've experienced. Those memories are treasures that no one can take away from you.
            </p>
            <p>
              While it's beautiful to visit the past, remember that you're also creating new memories right now. This
              moment, reading this message, is becoming a memory too. I love your tender heart and how deeply you feel
              everything. 💜
            </p>
          </div>
        </div>

        {/* Video Recommendation */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg">
          <h3 className="text-2xl font-dancing text-gray-800 mb-6 text-center">Embrace the Memories</h3>
          <div className="bg-gradient-to-r from-violet-400 to-purple-500 rounded-2xl p-6 text-white text-center">
            <Play className="h-12 w-12 mx-auto mb-4" />
            <h4 className="text-xl font-comfortaa font-semibold mb-2">Nostalgic Music Playlist</h4>
            <p className="font-comfortaa mb-4">Beautiful songs that honor the past while celebrating the present</p>
            <a
              href="https://www.youtube.com/watch?v=1SiylvmFI_8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-violet-600 px-6 py-3 rounded-full font-comfortaa font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Watch Video
            </a>
          </div>
        </div>

        {/* Additional Support */}
        <div className="text-center mt-8">
          <p className="font-comfortaa text-gray-600">
            Your memories are beautiful chapters in the story of your amazing life.
            <br />
            Keep writing new ones! 💜
          </p>
        </div>
      </div>
    </div>
  )
}
