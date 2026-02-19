import { HeroSlider } from "../components/HeroSlider";
import { Link } from "react-router";
import { 
  Leaf, 
  MapPin, 
  Bike, 
  Target, 
  Droplets, 
  Users, 
  Trees,
  Calendar,
  Star,
  ArrowRight
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";

export function Home() {
  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1692732908532-080b1200be15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtJTIwbW91bnRhaW4lMjBzY2VuaWMlMjB2aWV3fGVufDF8fHx8MTc3MTUwNjkzOHww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Welcome to Helderberg Farm",
      subtitle: "Where Adventure Meets Nature"
    },
    {
      image: "https://images.unsplash.com/photo-1626371972453-9d3041d2c1db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJ5JTIwcGlja2luZyUyMGZpZWxkfGVufDF8fHx8MTc3MTUwNjkzOHww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Fresh Strawberry Picking",
      subtitle: "Seasonal Berry Adventures for the Whole Family"
    },
    {
      image: "https://images.unsplash.com/photo-1713860052825-4798abffb5b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjB0cmFpbCUyMG1vdW50YWluc3xlbnwxfHx8fDE3NzE1MDY5Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Explore Scenic Trails",
      subtitle: "Hiking and Mountain Biking for All Skill Levels"
    },
    {
      image: "https://images.unsplash.com/photo-1528163353686-48373b77425f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBwaWNuaWMlMjBvdXRkb29yc3xlbnwxfHx8fDE3NzE1MDY5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Perfect Picnic Spots",
      subtitle: "Create Beautiful Memories Under Open Skies"
    }
  ];

  const activities = [
    {
      icon: <Leaf className="h-8 w-8" />,
      title: "Strawberry Picking",
      description: "Pick fresh, juicy strawberries straight from our fields during season (Nov-Apr).",
      image: "https://images.unsplash.com/photo-1616690602454-882bbb363daa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJpZXMlMjBmcmVzaCUyMHByb2R1Y2V8ZW58MXx8fHwxNzcxNTA2OTQwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      link: "/activities"
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: "Hiking Trails",
      description: "Explore scenic mountain trails with breathtaking views of the Helderberg.",
      image: "https://images.unsplash.com/photo-1713860052825-4798abffb5b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjB0cmFpbCUyMG1vdW50YWluc3xlbnwxfHx8fDE3NzE1MDY5Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      link: "/activities"
    },
    {
      icon: <Bike className="h-8 w-8" />,
      title: "Mountain Biking",
      description: "Challenge yourself on our exciting trails for all skill levels.",
      image: "https://images.unsplash.com/photo-1635126039432-1742dbb90506?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGJpa2luZyUyMHRyYWlsfGVufDF8fHx8MTc3MTQ3NjIxN3ww&ixlib=rb-4.1.0&q=80&w=1080",
      link: "/activities"
    },
    {
      icon: <Droplets className="h-8 w-8" />,
      title: "Picnic Areas",
      description: "Beautiful shaded spots perfect for family gatherings and relaxation.",
      image: "https://images.unsplash.com/photo-1651241736945-3668166147c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtJTIwcGljbmljJTIwYXJlYSUyMHRhYmxlc3xlbnwxfHx8fDE3NzE1MDY5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      link: "/activities"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Play Park",
      description: "Safe, fun playground equipment for children of all ages.",
      image: "https://images.unsplash.com/photo-1630637991997-1cd9c8b41ce1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHBsYXlncm91bmQlMjBvdXRkb29yfGVufDF8fHx8MTc3MTQyMjY3Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      link: "/activities"
    }
  ];

  const testimonials = [
    {
      name: "Sarah van der Merwe",
      comment: "Amazing place for a family day out! The kids loved the strawberry picking and the play park. We'll definitely be back!",
      rating: 5
    },
    {
      name: "John Thompson",
      comment: "Perfect venue for our company team building. The paintball was fantastic and the views are stunning.",
      rating: 5
    },
    {
      name: "Lisa Botha",
      comment: "Beautiful wedding venue! The staff were so helpful and the setting was absolutely magical.",
      rating: 5
    }
  ];

  return (
    <div>
      {/* Hero Slider */}
      <HeroSlider slides={heroSlides} />

      {/* Seasonal Alert */}
      <div className="bg-emerald-700 text-white py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 text-center">
            <Calendar className="h-5 w-5" />
            <p className="font-medium">
              🍓 Strawberry Season is Here! Visit us November through April for fresh picking.
            </p>
          </div>
        </div>
      </div>

      {/* Main Activities Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">Discover Our Activities</h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              From peaceful nature walks to thrilling outdoor adventures, there's something for everyone at Helderberg Farm.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((activity, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3 text-emerald-700">
                    {activity.icon}
                    <h3 className="text-xl font-bold text-stone-900">{activity.title}</h3>
                  </div>
                  <p className="text-stone-600 mb-4">{activity.description}</p>
                  <Button asChild variant="link" className="text-emerald-700 p-0">
                    <Link to={activity.link} className="flex items-center gap-2">
                      Learn More <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-emerald-700 hover:bg-emerald-800">
              <Link to="/activities">View All Activities</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Venue Hire CTA */}
      <section className="py-20 bg-stone-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1770150138358-5b8db4066e03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwd2VkZGluZyUyMHZlbnVlJTIwcnVzdGljfGVufDF8fHx8MTc3MTUwNjkzOXww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Venue"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Trees className="h-16 w-16 mx-auto mb-6 text-emerald-400" />
            <h2 className="text-4xl font-bold mb-4">Host Your Special Event</h2>
            <p className="text-xl text-stone-300 mb-8">
              From intimate weddings to corporate functions, our stunning venues provide the perfect backdrop for any occasion.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg" className="bg-emerald-600 hover:bg-emerald-700">
                <Link to="/venue-hire">Explore Venue Options</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm text-white border-white hover:bg-white/20">
                <Link to="/contact">Request a Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">What Visitors Say</h2>
            <p className="text-xl text-stone-600">
              Don't just take our word for it - hear from our happy guests!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-stone-700 mb-4 italic">"{testimonial.comment}"</p>
                  <p className="font-bold text-stone-900">- {testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Location Preview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-stone-900 mb-6">Find Us in Somerset West</h2>
              <p className="text-lg text-stone-600 mb-6">
                Nestled at the foot of the stunning Helderberg Mountains, our farm is easily accessible and offers free parking for all visitors.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <MapPin className="h-6 w-6 text-emerald-700 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-stone-900">Address</p>
                    <p className="text-stone-600">Somerset West, Western Cape, South Africa</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="h-6 w-6 text-emerald-700 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-stone-900">Hours</p>
                    <p className="text-stone-600">Mon-Fri: 9AM-5PM | Weekends: 8AM-6PM</p>
                  </div>
                </div>
              </div>
              <Button asChild size="lg" className="bg-emerald-700 hover:bg-emerald-800">
                <Link to="/contact">Get Directions</Link>
              </Button>
            </div>
            <div className="h-96 rounded-lg overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1668900016730-75a72135f96d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHNjZW5pY3xlbnwxfHx8fDE3NzE0MDQ1MDF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Helderberg Mountains"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
