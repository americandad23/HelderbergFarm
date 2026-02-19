import { 
  Home as HomeIcon, 
  Users, 
  Flame, 
  Trees,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Phone,
  Mail,
  MapPin,
  Droplets,
  Zap,
  Info
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Link } from "react-router";

export function Accommodation() {
  const features = [
    {
      icon: <HomeIcon className="h-6 w-6" />,
      title: "Historic Charm",
      description: "Stay in an authentic farm worker's house with rustic character"
    },
    {
      icon: <Trees className="h-6 w-6" />,
      title: "Forest Location",
      description: "Nestled right next to the dam, 1km from hiking trails"
    },
    {
      icon: <Flame className="h-6 w-6" />,
      title: "Campfire Experience",
      description: "Indoor fireplace and outdoor fire pit for authentic camping"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Intimate Setting",
      description: "Perfect for small families or groups of friends (max 6 people)"
    }
  ];

  const includes = [
    "Indoor fireplace",
    "Table and seating",
    "6 small mattresses",
    "Outdoor fireplace",
    "Free forest hike",
    "Parking at Green Shed",
    "Water & toilets at Green Shed (100m away)"
  ];

  const notIncluded = [
    "No electricity",
    "No water at hut",
    "No shower facilities",
    "No bedding (bring your own)",
    "No utensils (bring your own)",
    "No firewood (bring your own)"
  ];

  const rules = [
    "Book-in: 12pm to 5pm",
    "Book-out: 8am to 10am",
    "Bring your own sleeping bags/bedding",
    "Bring your own utensils, wood & grid",
    "No music allowed",
    "No smoking inside the hut",
    "Be cautious of forest fires, especially in summer",
    "Only registered dogs allowed (register at Tea Garden)",
    "Booking is essential"
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1767284933117-70a1cba02bf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydXN0aWMlMjBjYWJpbiUyMGZvcmVzdHxlbnwxfHx8fDE3NzE1MDc0MzR8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Dam Hut Accommodation"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white px-4">
          <Badge className="mb-4 bg-emerald-600 text-white text-sm py-2 px-4">
            Overnight Accommodation
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">The Dam Hut</h1>
          <p className="text-xl md:text-2xl">Historical Farm Worker's House</p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-stone-900 mb-6">Escape to Nature</h2>
              <p className="text-xl text-stone-600 leading-relaxed mb-6">
                Our very famous Dam Hut is situated right next to the dam in the forest, 1km from the Hiking Trails' starting point. If you're looking to break away from society, the Dam Hut is the perfect place to go!
              </p>
              <p className="text-lg text-stone-600 leading-relaxed">
                Get the feel of real nature! No electricity and no water, only the sound of nature around a campfire. It is ideal for a small family or a couple of friends. The path through the forest is suitable for young children as well as the elderly.
              </p>
            </div>

            {/* Alert */}
            <Alert className="bg-emerald-50 border-emerald-600">
              <Info className="h-5 w-5 text-emerald-700" />
              <AlertTitle className="text-emerald-900">Authentic Off-Grid Experience</AlertTitle>
              <AlertDescription className="text-stone-700">
                This is a true back-to-nature experience. Come prepared for a rustic stay without modern conveniences but with unforgettable memories!
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-stone-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-stone-900 mb-12 text-center">What Makes It Special</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="text-center bg-white">
                  <CardContent className="p-6">
                    <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-700">
                      {feature.icon}
                    </div>
                    <h3 className="font-bold text-stone-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-stone-600">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Accommodation Details */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Inside the Hut */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl text-stone-900 flex items-center gap-3">
                      <HomeIcon className="h-8 w-8 text-emerald-700" />
                      Inside the Dam Hut
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <p className="text-stone-600">
                      The Dam Hut can accommodate a maximum of <strong>6 people</strong>. The inside consists of a fireplace, a table and 6 small mattresses. Next to the hut, there's an outside fireplace.
                    </p>
                    
                    <div>
                      <h4 className="font-bold text-stone-900 mb-3">What's Included:</h4>
                      <div className="space-y-2">
                        {includes.map((item, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                            <span className="text-stone-600 text-sm">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-stone-900 mb-3">What's NOT Included:</h4>
                      <div className="space-y-2">
                        {notIncluded.map((item, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <Zap className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                            <span className="text-stone-600 text-sm">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Gallery */}
              <div className="space-y-6">
                <div className="h-64 rounded-lg overflow-hidden shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1723572028223-37ff49d8e9ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYW0lMjB3YXRlciUyMGZvcmVzdHxlbnwxfHx8fDE3NzE1MDc0MzV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Dam and Forest"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-40 rounded-lg overflow-hidden shadow-lg">
                    <img
                      src="https://images.unsplash.com/photo-1735743597573-65f601aea721?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1wZmlyZSUyMHdvb2RzJTIwbmlnaHR8ZW58MXx8fHwxNzcxNTA3NDM1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Campfire"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="h-40 rounded-lg overflow-hidden shadow-lg">
                    <img
                      src="https://images.unsplash.com/photo-1551573013-ba62ba20c5e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBodXQlMjBuYXR1cmV8ZW58MXx8fHwxNzcxNTA3NDM1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Forest Path"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-12 bg-amber-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Alert className="bg-white border-amber-600">
              <AlertTriangle className="h-5 w-5 text-amber-700" />
              <AlertTitle className="text-amber-900">Important Safety Notice</AlertTitle>
              <AlertDescription className="text-stone-700">
                Please be cautious of forest fires, especially in summertime. Always ensure fires are completely extinguished before leaving the area. Follow all fire safety guidelines provided during check-in.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </section>

      {/* Rules & Guidelines */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl text-stone-900">Dam Hut Bookings & Rules</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {rules.map((rule, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-1" />
                      <span className="text-stone-700">{rule}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 bg-emerald-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <DollarSign className="h-16 w-16 mx-auto mb-4" />
              <h2 className="text-4xl font-bold mb-4">Costs & Fees</h2>
              <p className="text-xl text-emerald-100">
                Affordable rates for an unforgettable nature experience
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6 text-center">
                  <h3 className="font-bold text-lg mb-2">Hut Rental</h3>
                  <p className="text-3xl font-bold mb-2">R200</p>
                  <p className="text-sm text-emerald-100">per night</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6 text-center">
                  <h3 className="font-bold text-lg mb-2">Adult Entrance</h3>
                  <p className="text-3xl font-bold mb-2">R70</p>
                  <p className="text-sm text-emerald-100">per person/night</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6 text-center">
                  <h3 className="font-bold text-lg mb-2">Kids Entrance</h3>
                  <p className="text-3xl font-bold mb-2">R50</p>
                  <p className="text-sm text-emerald-100">per child/night</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6 text-center">
                  <h3 className="font-bold text-lg mb-2">Cash Deposit</h3>
                  <p className="text-3xl font-bold mb-2">R500</p>
                  <p className="text-sm text-emerald-100">refundable (cash only)</p>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8 text-center">
              <p className="text-emerald-100 text-sm">
                * Deposit is refundable after inspection upon check-out
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-stone-900 text-white border-0">
              <CardContent className="p-10">
                <div className="text-center mb-8">
                  <Clock className="h-16 w-16 mx-auto mb-4 text-emerald-400" />
                  <h2 className="text-3xl font-bold mb-4">Ready to Book Your Stay?</h2>
                  <p className="text-xl text-stone-300 mb-2">
                    <strong className="text-emerald-400">Booking is Essential!</strong>
                  </p>
                  <p className="text-stone-400">
                    Contact us to check availability and reserve your dates at the Dam Hut
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <a 
                    href="tel:0218554308"
                    className="flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-lg transition-colors"
                  >
                    <Phone className="h-6 w-6" />
                    <div className="text-left">
                      <div className="text-xs text-emerald-200">Call Us</div>
                      <div className="font-bold">021 855 4308</div>
                    </div>
                  </a>

                  <a 
                    href="mailto:helderbergfarm@mweb.co.za"
                    className="flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-lg transition-colors"
                  >
                    <Mail className="h-6 w-6" />
                    <div className="text-left">
                      <div className="text-xs text-emerald-200">Email Us</div>
                      <div className="font-bold text-sm">helderbergfarm@mweb.co.za</div>
                    </div>
                  </a>
                </div>

                <div className="text-center">
                  <Button asChild size="lg" className="bg-white text-emerald-700 hover:bg-emerald-50">
                    <Link to="/contact">Visit Contact Page</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 bg-stone-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <MapPin className="h-10 w-10 text-emerald-700 mx-auto mb-3" />
                  <h3 className="font-bold text-stone-900 mb-2">Location</h3>
                  <p className="text-sm text-stone-600">
                    1km from hiking trail start<br />
                    Parking at Green Shed
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <Droplets className="h-10 w-10 text-emerald-700 mx-auto mb-3" />
                  <h3 className="font-bold text-stone-900 mb-2">Facilities</h3>
                  <p className="text-sm text-stone-600">
                    Water & toilets at<br />
                    Green Shed (100m away)
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <Trees className="h-10 w-10 text-emerald-700 mx-auto mb-3" />
                  <h3 className="font-bold text-stone-900 mb-2">Experience</h3>
                  <p className="text-sm text-stone-600">
                    Includes free forest hike<br />
                    Perfect for all ages
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
