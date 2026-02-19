import {
  Leaf,
  MapPin,
  Bike,
  Target,
  Droplets,
  Users,
  Calendar,
  Clock,
  DollarSign,
  AlertCircle,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import {
  Alert,
  AlertDescription,
} from "../components/ui/alert";
import { Button } from "../components/ui/button";
import { Link } from "react-router";

export function Activities() {
  const activities = [
    {
      icon: <Leaf className="h-10 w-10" />,
      title: "Strawberry Picking",
      description:
        "Experience the joy of picking fresh, juicy strawberries straight from our fields. Perfect for families with children—enjoy the fruits of your labor and take home baskets of delicious berries!",
      image:
        "https://images.unsplash.com/photo-1626371972453-9d3041d2c1db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJ5JTIwcGlja2luZyUyMGZpZWxkfGVufDF8fHx8MTc3MTUwNjkzOHww&ixlib=rb-4.1.0&q=80&w=1080",
      season: "November - April",
      duration: "Self-paced",
      pricing: "R50 entry + R80/kg",
      permit: "No permit required",
      details: [
        "Bring your own containers or purchase baskets on site",
        "Suitable for all ages",
        "Best visited in the morning for freshest berries",
        "Sun hats and sunscreen recommended",
      ],
    },
    {
      icon: <MapPin className="h-10 w-10" />,
      title: "Hiking Trails",
      description:
        "Explore our network of scenic hiking trails with breathtaking views of the Helderberg Mountains. Choose from easy family walks to challenging mountain routes suitable for experienced hikers.",
      image:
        "https://images.unsplash.com/photo-1713860052825-4798abffb5b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjB0cmFpbCUyMG1vdW50YWluc3xlbnwxfHx8fDE3NzE1MDY5Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      season: "Year-round",
      duration: "1-4 hours",
      pricing: "R50 per person",
      permit: "Required - Purchase at entrance",
      details: [
        "Multiple trail difficulty levels available",
        "Trail maps provided at entrance",
        "Wear appropriate hiking shoes",
        "Carry sufficient water and snacks",
        "Dog-friendly on leash",
      ],
    },
    {
      icon: <Bike className="h-10 w-10" />,
      title: "Mountain Biking",
      description:
        "Challenge yourself on our exciting mountain biking trails designed for all skill levels. From beginner-friendly paths to technical single tracks, adrenaline awaits!",
      image:
        "https://images.unsplash.com/photo-1635126039432-1742dbb90506?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGJpa2luZyUyMHRyYWlsfGVufDF8fHx8MTc3MTQ3NjIxN3ww&ixlib=rb-4.1.0&q=80&w=1080",
      season: "Year-round",
      duration: "1-3 hours",
      pricing: "R80 per person",
      permit: "Required with indemnity form",
      details: [
        "Bring your own bike and helmet (mandatory)",
        "Beginner, intermediate, and advanced routes",
        "Trail markings and signage throughout",
        "First aid station available",
        "Bike wash area at exit",
      ],
    },
    {
      icon: <Droplets className="h-10 w-10" />,
      title: "Picnic Areas",
      description:
        "Relax in our beautiful shaded picnic areas surrounded by nature. Perfect for family gatherings, casual lunches, or peaceful afternoon retreats under the trees.",
      image:
        "https://images.unsplash.com/photo-1651241736945-3668166147c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtJTIwcGljbmljJTIwYXJlYSUyMHRhYmxlc3xlbnwxfHx8fDE3NzE1MDY5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      season: "Year-round",
      duration: "Full day access",
      pricing: "R30 per person",
      permit: "No permit required",
      details: [
        "Bring your own picnic or buy from our tea garden",
        "Shaded tables and benches available",
        "First-come, first-served seating",
        "Braai facilities available (R100 deposit)",
        "Clean restroom facilities nearby",
      ],
    },
    {
      icon: <Users className="h-10 w-10" />,
      title: "Play Park",
      description:
        "Let the kids burn off energy in our safe, fun playground featuring swings, slides, jungle gyms, and climbing structures designed for children of all ages.",
      image:
        "https://images.unsplash.com/photo-1630637991997-1cd9c8b41ce1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHBsYXlncm91bmQlMjBvdXRkb29yfGVufDF8fHx8MTc3MTQyMjY3Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      season: "Year-round",
      duration: "All day",
      pricing: "Included in entry fee",
      permit: "No permit required",
      details: [
        "Suitable for ages 2-12",
        "Shaded seating for parents",
        "Soft-fall surface for safety",
        "Parent supervision required at all times",
        "Clean and well-maintained equipment",
      ],
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-80 flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1668900016730-75a72135f96d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHNjZW5pY3xlbnwxfHx8fDE3NzE0MDQ1MDF8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Activities"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Our Activities
          </h1>
          <p className="text-xl md:text-2xl">
            Adventure Awaits at Every Turn
          </p>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-8 bg-emerald-50">
        <div className="container mx-auto px-4">
          <Alert className="bg-white border-emerald-600">
            <AlertCircle className="h-5 w-5 text-emerald-700" />
            <AlertDescription className="text-stone-700">
              <strong>Please Note:</strong> Some activities
              require advance booking or permits. Weather
              conditions may affect availability. Contact us to
              confirm before your visit.
            </AlertDescription>
          </Alert>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-12">
            {activities.map((activity, index) => (
              <Card key={index} className="overflow-hidden">
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
                >
                  <div
                    className={`relative h-80 lg:h-auto ${index % 2 === 1 ? "lg:order-2" : ""}`}
                  >
                    <img
                      src={activity.image}
                      alt={activity.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div
                    className={`p-8 lg:p-10 ${index % 2 === 1 ? "lg:order-1" : ""}`}
                  >
                    <CardHeader className="p-0 mb-6">
                      <div className="flex items-center gap-4 mb-4 text-emerald-700">
                        {activity.icon}
                        <CardTitle className="text-3xl text-stone-900">
                          {activity.title}
                        </CardTitle>
                      </div>
                      <p className="text-lg text-stone-600 leading-relaxed">
                        {activity.description}
                      </p>
                    </CardHeader>

                    <CardContent className="p-0 space-y-6">
                      {/* Quick Info */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-start gap-2">
                          <Calendar className="h-5 w-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-stone-900">
                              Season
                            </p>
                            <p className="text-sm text-stone-600">
                              {activity.season}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Clock className="h-5 w-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-stone-900">
                              Duration
                            </p>
                            <p className="text-sm text-stone-600">
                              {activity.duration}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <DollarSign className="h-5 w-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-stone-900">
                              Pricing
                            </p>
                            <p className="text-sm text-stone-600">
                              {activity.pricing}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <AlertCircle className="h-5 w-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-stone-900">
                              Permit
                            </p>
                            <p className="text-sm text-stone-600">
                              {activity.permit}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Details */}
                      <div>
                        <p className="font-bold text-stone-900 mb-3">
                          What to Know:
                        </p>
                        <ul className="space-y-2">
                          {activity.details.map(
                            (detail, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-stone-600"
                              >
                                <span className="text-emerald-700 mt-1">
                                  •
                                </span>
                                <span className="text-sm">
                                  {detail}
                                </span>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-emerald-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Start Your Adventure?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Plan your visit today and experience all that
            Helderberg Farm has to offer. We can't wait to
            welcome you!
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-emerald-700 hover:bg-emerald-50"
            >
              <Link to="/contact">Book Now</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-emerald-600 hover:bg-emerald-800 border-white text-white"
            >
              <Link to="/venue-hire">Explore Venue Hire</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}