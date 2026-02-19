import { Heart, Users, Sprout, Mountain } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";

export function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1634428927683-aa28ff463204?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydXN0aWMlMjBmYXJtJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc3MTUwNjk0MHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Helderberg Farm"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Our Story</h1>
          <p className="text-xl md:text-2xl">A Family Legacy Rooted in Nature</p>
        </div>
      </section>

      {/* Main Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-stone-700 leading-relaxed mb-6">
                Nestled at the foot of the majestic Helderberg Mountains in Somerset West, Helderberg Farm has been a cornerstone of family adventure and natural beauty for generations. What began as a humble strawberry farm has blossomed into one of the Western Cape's most beloved outdoor adventure destinations.
              </p>
              <p className="text-lg text-stone-600 leading-relaxed mb-6">
                Our journey started with a simple vision: to share the beauty of our land and the joy of outdoor living with families from all walks of life. Today, we're proud to offer a diverse range of activities that honor our agricultural heritage while embracing the spirit of adventure and exploration.
              </p>
              <p className="text-lg text-stone-600 leading-relaxed">
                From our famous strawberry fields to the winding mountain trails, every corner of Helderberg Farm tells a story of dedication, love for the land, and commitment to creating unforgettable experiences for our guests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">What We Stand For</h2>
            <p className="text-xl text-stone-600">The values that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center bg-white">
              <CardContent className="p-8">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-emerald-700" />
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-3">Family First</h3>
                <p className="text-stone-600">
                  Creating safe, welcoming spaces where families can connect and make memories together.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center bg-white">
              <CardContent className="p-8">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sprout className="h-8 w-8 text-emerald-700" />
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-3">Sustainability</h3>
                <p className="text-stone-600">
                  Farming and operating with respect for the environment and future generations.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center bg-white">
              <CardContent className="p-8">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-emerald-700" />
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-3">Community</h3>
                <p className="text-stone-600">
                  Building connections and supporting our local Somerset West community.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center bg-white">
              <CardContent className="p-8">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mountain className="h-8 w-8 text-emerald-700" />
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-3">Adventure</h3>
                <p className="text-stone-600">
                  Encouraging exploration, outdoor activity, and a love for nature.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">Life on the Farm</h2>
            <p className="text-xl text-stone-600">Experience the beauty of Helderberg Farm</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="h-80 rounded-lg overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1692732908532-080b1200be15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtJTIwbW91bnRhaW4lMjBzY2VuaWMlMjB2aWV3fGVufDF8fHx8MTc3MTUwNjkzOHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Mountain Views"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="h-80 rounded-lg overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1626371972453-9d3041d2c1db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJ5JTIwcGlja2luZyUyMGZpZWxkfGVufDF8fHx8MTc3MTUwNjkzOHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Strawberry Fields"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="h-80 rounded-lg overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1668900016730-75a72135f96d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHNjZW5pY3xlbnwxfHx8fDE3NzE0MDQ1MDF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Scenic Landscapes"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="h-80 rounded-lg overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1528163353686-48373b77425f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBwaWNuaWMlMjBvdXRkb29yc3xlbnwxfHx8fDE3NzE1MDY5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Family Activities"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="h-80 rounded-lg overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1713860052825-4798abffb5b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjB0cmFpbCUyMG1vdW50YWluc3xlbnwxfHx8fDE3NzE1MDY5Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Hiking Trails"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="h-80 rounded-lg overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1634428927683-aa28ff463204?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydXN0aWMlMjBmYXJtJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc3MTUwNjk0MHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Rustic Charm"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Section */}
      <section className="py-16 bg-stone-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Our Heritage</h2>
            <p className="text-xl text-stone-300 leading-relaxed mb-8">
              For over three generations, the land beneath the Helderberg Mountains has been tended by our family. We've watched strawberries grow, trails form, and countless memories made. Our rustic charm isn't manufactured—it's the authentic result of years of love, hard work, and a deep connection to this special place.
            </p>
            <p className="text-lg text-stone-400 leading-relaxed">
              Today, we continue this legacy by welcoming families to experience the same natural beauty and outdoor adventures that have defined our farm for decades. We invite you to become part of our story.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
