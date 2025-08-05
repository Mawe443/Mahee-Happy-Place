import Link from "next/link"
import { Heart, Cloud, Sun, Zap, Battery, Clock, HelpCircle } from "lucide-react"

const emotions = [
  {
    name: "angry",
    icon: Zap,
    color: "from-red-400 to-orange-500",
    bgColor: "from-red-50 to-orange-50",
    description: "Feeling frustrated or upset",
    href: "/feelings/angry",
  },
  {
    name: "sad",
    icon: Cloud,
    color: "from-blue-400 to-indigo-500",
    bgColor: "from-blue-50 to-indigo-50",
    description: "Feeling down or melancholy",
    href: "/feelings/sad",
  },
  {
    name: "anxious",
    icon: Heart,
    color: "from-yellow-400 to-amber-500",
    bgColor: "from-yellow-50 to-amber-50",
    description: "Feeling worried or nervous",
    href: "/feelings/anxious",
  },
  {
    name: "overstimulated",
    icon: Zap,
    color: "from-purple-400 to-pink-500",
    bgColor: "from-purple-50 to-pink-50",
    description: "Feeling overwhelmed by too much input",
    href: "/feelings/overstimulated",
  },
  {
    name: "understimulated",
    icon: Battery,
    color: "from-gray-400 to-slate-500",
    bgColor: "from-gray-50 to-slate-50",
    description: "Feeling bored or restless",
    href: "/feelings/understimulated",
  },
  {
    name: "happy",
    icon: Sun,
    color: "from-green-400 to-teal-500",
    bgColor: "from-green-50 to-teal-50",
    description: "Feeling joyful and content",
    href: "/feelings/happy",
  },
  {
    name: "nostalgic",
    icon: Clock,
    color: "from-violet-400 to-purple-500",
    bgColor: "from-violet-50 to-purple-50",
    description: "Feeling sentimental about the past",
    href: "/feelings/nostalgic",
  },
  {
    name: "lost",
    icon: HelpCircle,
    color: "from-teal-400 to-cyan-500",
    bgColor: "from-teal-50 to-cyan-50",
    description: "Feeling uncertain or confused",
    href: "/feelings/lost",
  },
]

export default function FeelingsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <Heart className="h-16 w-16 text-pink-500 mx-auto mb-6 floating-element" />
          <h1 className="text-5xl font-dancing text-gray-800 mb-4">How are you feeling?</h1>
          <p className="text-xl font-comfortaa text-gray-600 max-w-2xl mx-auto">
            It's okay to feel whatever you're feeling. Choose what resonates with you right now, and I'll be here to
            support you through it. 💕
          </p>
        </div>

        {/* Emotions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {emotions.map((emotion) => {
            const Icon = emotion.icon
            return (
              <Link key={emotion.name} href={emotion.href}>
                <div
                  className={`group bg-gradient-to-br ${emotion.bgColor} rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-white/50`}
                >
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${emotion.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-md`}
                  >
                    <Icon className="h-8 w-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-dancing text-gray-800 mb-3 capitalize">{emotion.name}</h3>

                  <p className="text-gray-600 font-comfortaa text-sm leading-relaxed">{emotion.description}</p>

                  <div className="mt-4 text-sm font-comfortaa text-gray-500 group-hover:text-gray-700 transition-colors duration-300">
                    Click for comfort & support →
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Bottom message */}
        <div className="text-center mt-16">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-dancing text-gray-800 mb-4">Remember, Beautiful</h3>
            <p className="font-comfortaa text-gray-600 leading-relaxed">
              Your feelings are valid, and you don't have to go through them alone. Each emotion is temporary and serves
              a purpose. You are loved, you are strong, and you are exactly where you need to be right now. ✨
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
