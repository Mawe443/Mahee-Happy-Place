import { Heart, Music, Palette, Brain, UtensilsIcon as UtensilsCooking, Sparkles } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Music,
    title: "Listen to Music",
    description: "Connect your Spotify and discover playlists that match your mood",
    href: "/spotify",
    color: "from-green-400 to-emerald-400",
  },
  {
    icon: Palette,
    title: "Create Art",
    description: "Find inspiration for drawing, painting, crafts, and creative projects",
    href: "/art",
    color: "from-purple-400 to-pink-400",
  },
  {
    icon: Brain,
    title: "Navigate Feelings",
    description: "Get personalized support and comfort for any emotion you're experiencing",
    href: "/feelings",
    color: "from-blue-400 to-indigo-400",
  },
  {
    icon: UtensilsCooking,
    title: "Discover Food",
    description: "Easy recipes and comfort foods perfect for any mood or craving",
    href: "/food",
    color: "from-orange-400 to-red-400",
  },
  {
    icon: Sparkles,
    title: "Random Fun",
    description: "Spontaneous activities and ideas to brighten your day",
    href: "/random",
    color: "from-yellow-400 to-pink-400",
  },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="floating-element mb-8">
            <Heart className="h-20 w-20 text-pink-500 mx-auto mb-6" />
          </div>

          <h1 className="font-dancing text-6xl md:text-8xl text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text mb-6">
            Hey Love ❤️
          </h1>

          <div className="max-w-2xl mx-auto space-y-6">
            <p className="text-xl md:text-2xl text-gray-700 font-comfortaa leading-relaxed">
              Welcome to your very own happy place! I created this special website just for you, filled with all the
              things that bring you joy and comfort.
            </p>

            <p className="text-lg text-gray-600 font-comfortaa">
              Whether you're looking for music that matches your mood, creative inspiration, comfort during tough times,
              delicious recipes, or just something fun to do - everything here is made with love, just for you. ✨
            </p>
          </div>
        </div>

        {/* Floating decorative elements */}
        <div className="absolute top-20 left-10 floating-element" style={{ animationDelay: "1s" }}>
          <div className="w-4 h-4 bg-pink-300 rounded-full opacity-60"></div>
        </div>
        <div className="absolute top-40 right-20 floating-element" style={{ animationDelay: "2s" }}>
          <div className="w-6 h-6 bg-purple-300 rounded-full opacity-60"></div>
        </div>
        <div className="absolute bottom-20 left-20 floating-element" style={{ animationDelay: "0.5s" }}>
          <div className="w-5 h-5 bg-blue-300 rounded-full opacity-60"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-dancing text-center text-gray-800 mb-12">What would you like to do today?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Link key={feature.title} href={feature.href}>
                  <div className="group bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-white/20">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </div>

                    <h3 className="text-xl font-comfortaa font-semibold text-gray-800 mb-3">{feature.title}</h3>

                    <p className="text-gray-600 font-comfortaa leading-relaxed">{feature.description}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Bottom message */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-lg font-dancing text-gray-700 mb-4">
            "Every moment with you is a gift, and this is my gift to you"
          </p>
          <div className="flex justify-center space-x-2">
            <Heart className="h-5 w-5 text-pink-500" />
            <Heart className="h-5 w-5 text-purple-500" />
            <Heart className="h-5 w-5 text-blue-500" />
          </div>
        </div>
      </section>
    </div>
  )
}
