import { 
  Heart, 
  Users, 
  Cake,
  Briefcase,
  CheckCircle,
  Star
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Link } from "react-router";

export function VenueHire() {
  const venues = [
    {
      icon: <Heart className="h-10 w-10" />,
      title: "Wedding Venue",
      description: "Say 'I do' surrounded by breathtaking mountain views and rustic charm. Our wedding venue offers the perfect blend of natural beauty and elegant simplicity.",
      image: "https://images.unsplash.com/photo-1770150138358-5b8db4066e03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwd2VkZGluZyUyMHZlbnVlJTIwcnVzdGljfGVufDF8fHx8MTc3MTUwNjkzOXww&ixlib=rb-4.1.0&q=80&w=1080",
      capacity: "Up to 150 guests",
      features: [
        "Stunning mountain backdrop",
        "Indoor and outdoor ceremony options",
        "Bridal suite available",
        "Ample parking for guests",
        "Professional lighting setup",
        "Weather contingency plan"
      ],
      packages: [
        { name: "Basic Package", price: "From R15,000", includes: "Venue hire, tables & chairs, basic setup" },
        { name: "Premium Package", price: "From R25,000", includes: "Full day hire, decor setup, coordinator, lighting" },
        { name: "Luxury Package", price: "Contact us", includes: "Exclusive use, full styling, catering coordination" }
      ]
    },
    {
      icon: <Cake className="h-10 w-10" />,
      title: "Birthday Parties",
      description: "Create unforgettable birthday memories with our party venue options. From children's parties to milestone celebrations, we have the perfect space for you.",
      image: "https://images.unsplash.com/photo-1766719628749-caedf73e7e99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwYmlydGhkYXklMjBwYXJ0eSUyMHZlbnVlfGVufDF8fHx8MTc3MTUwNjk0MXww&ixlib=rb-4.1.0&q=80&w=1080",
      capacity: "10-80 guests",
      features: [
        "Exclusive use of play park",
        "Shaded party area",
        "Access to picnic facilities",
        "Optional activity packages",
        "Dedicated party coordinator",
        "Birthday cake table setup"
      ],
      packages: [
        { name: "Kids Party", price: "From R2,500", includes: "3-hour venue hire, play park access, 20 kids" },
        { name: "Family Celebration", price: "From R4,500", includes: "5-hour hire, picnic area, activity options" },
        { name: "All-Inclusive", price: "From R8,000", includes: "Full day, catering, activities, entertainment" }
      ]
    },
    {
      icon: <Briefcase className="h-10 w-10" />,
      title: "Corporate Events",
      description: "Host your next team building event, company picnic, or corporate function in our inspiring outdoor setting. Perfect for building connections and boosting morale.",
      image: "https://images.unsplash.com/photo-1528163353686-48373b77425f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBwaWNuaWMlMjBvdXRkb29yc3xlbnwxfHx8fDE3NzE1MDY5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      capacity: "20-200 guests",
      features: [
        "Team building activities included",
        "Conference facilities available",
        "Audio/visual equipment",
        "Breakaway areas",
        "Catering options",
        "Professional event coordination"
      ],
      packages: [
        { name: "Half Day", price: "From R5,000", includes: "4 hours, basic facilities, activity options" },
        { name: "Full Day", price: "From R10,000", includes: "8 hours, all facilities, team building package" },
        { name: "Custom Package", price: "Contact us", includes: "Tailored to your specific needs and goals" }
      ]
    },
    {
      icon: <Users className="h-10 w-10" />,
      title: "Private Functions",
      description: "Whether it's a family reunion, anniversary celebration, or any special gathering, our versatile venues can be tailored to your vision.",
      image: "https://images.unsplash.com/photo-1651241736945-3668166147c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtJTIwcGljbmljJTIwYXJlYSUyMHRhYmxlc3xlbnwxfHx8fDE3NzE1MDY5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      capacity: "15-100 guests",
      features: [
        "Flexible space configuration",
        "Indoor and outdoor options",
        "Bring your own catering or use ours",
        "Extended hours available",
        "Decor setup assistance",
        "Sound system included"
      ],
      packages: [
        { name: "Small Gathering", price: "From R2,000", includes: "4 hours, up to 30 guests, basic setup" },
        { name: "Medium Event", price: "From R4,500", includes: "6 hours, up to 60 guests, full facilities" },
        { name: "Large Function", price: "From R8,000", includes: "8 hours, up to 100 guests, premium setup" }
      ]
    }
  ];

  const addOns = [
    { name: "Extra Tables & Chairs", price: "R50 per set" },
    { name: "Portable Toilets", price: "R800 each" },
    { name: "Braai Facilities", price: "R500" },
    { name: "Sound System Upgrade", price: "R1,500" },
    { name: "Professional Lighting", price: "R2,500" },
    { name: "Decor Package", price: "From R3,000" },
    { name: "Event Coordinator", price: "R2,000" },
    { name: "Security Service", price: "R1,500" }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1770150138358-5b8db4066e03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwd2VkZGluZyUyMHZlbnVlJTIwcnVzdGljfGVufDF8fHx8MTc3MTUwNjkzOXww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Venue Hire"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Venue Hire</h1>
          <p className="text-xl md:text-2xl">Your Perfect Event Starts Here</p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-stone-900 mb-6">Create Unforgettable Moments</h2>
            <p className="text-lg text-stone-600 leading-relaxed">
              At Helderberg Farm, we believe every celebration deserves a stunning backdrop. Whether you're planning an intimate wedding, a milestone birthday, or a corporate retreat, our versatile venues and spectacular mountain views provide the perfect setting for your special occasion.
            </p>
          </div>
        </div>
      </section>

      {/* Venue Options */}
      <section className="py-16 bg-stone-50">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {venues.map((venue, index) => (
              <div key={index}>
                <Card className="overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                    <div className="relative h-80 lg:h-auto">
                      <img
                        src={venue.image}
                        alt={venue.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-emerald-600 text-white text-sm py-2 px-3">
                          {venue.capacity}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-8 lg:p-10">
                      <CardHeader className="p-0 mb-6">
                        <div className="flex items-center gap-4 mb-4 text-emerald-700">
                          {venue.icon}
                          <CardTitle className="text-3xl text-stone-900">{venue.title}</CardTitle>
                        </div>
                        <p className="text-lg text-stone-600 leading-relaxed">
                          {venue.description}
                        </p>
                      </CardHeader>
                      
                      <CardContent className="p-0 space-y-6">
                        {/* Features */}
                        <div>
                          <h4 className="font-bold text-stone-900 mb-3">Venue Features:</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {venue.features.map((feature, idx) => (
                              <div key={idx} className="flex items-start gap-2 text-stone-600">
                                <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                <span className="text-sm">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Packages */}
                        <div>
                          <h4 className="font-bold text-stone-900 mb-3">Available Packages:</h4>
                          <div className="space-y-3">
                            {venue.packages.map((pkg, idx) => (
                              <div key={idx} className="bg-emerald-50 p-4 rounded-lg">
                                <div className="flex justify-between items-start mb-2">
                                  <h5 className="font-bold text-stone-900">{pkg.name}</h5>
                                  <span className="text-emerald-700 font-bold">{pkg.price}</span>
                                </div>
                                <p className="text-sm text-stone-600">{pkg.includes}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-stone-900 mb-4">Available Add-Ons</h2>
              <p className="text-lg text-stone-600">
                Customize your event with our range of additional services and equipment
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {addOns.map((addOn, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-stone-900 mb-2">{addOn.name}</h4>
                    <p className="text-emerald-700 font-bold">{addOn.price}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">What Our Clients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="bg-white">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-stone-700 mb-4 italic">
                  "Our wedding at Helderberg Farm was absolutely magical! The mountain views, the rustic charm, and the professional staff made our day perfect. Highly recommend!"
                </p>
                <p className="font-bold text-stone-900">- Emma & Michael</p>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-stone-700 mb-4 italic">
                  "Best birthday party venue ever! The kids had an absolute blast with all the activities, and the staff were so helpful with setup. Will definitely book again!"
                </p>
                <p className="font-bold text-stone-900">- Rachel M.</p>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-stone-700 mb-4 italic">
                  "Fantastic corporate event venue! Our team building day was a huge success. The activities were fun, facilities were excellent, and the setting was inspiring."
                </p>
                <p className="font-bold text-stone-900">- David K., CEO</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-emerald-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Book Your Event?</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Get in touch with us today to discuss your requirements and receive a personalized quote for your special occasion.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-emerald-700 hover:bg-emerald-50">
              <Link to="/contact">Request a Quote</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-emerald-600 hover:bg-emerald-800 border-white text-white">
              <Link to="/contact">Schedule a Viewing</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
