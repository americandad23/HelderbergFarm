import { Coffee, Leaf, ShoppingBag, UtensilsCrossed, Clock } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Link } from "react-router";

export function TeaGarden() {
  const menuCategories = [
    {
      title: "Hot Beverages",
      icon: <Coffee className="h-6 w-6" />,
      items: [
        { name: "Cappuccino", price: "R35" },
        { name: "Latte", price: "R35" },
        { name: "Americano", price: "R30" },
        { name: "Espresso", price: "R25" },
        { name: "Hot Chocolate", price: "R35" },
        { name: "Specialty Teas", price: "R30" }
      ]
    },
    {
      title: "Fresh Baked Goods",
      icon: <UtensilsCrossed className="h-6 w-6" />,
      items: [
        { name: "Homemade Scones with Jam & Cream", price: "R45" },
        { name: "Strawberry Cheesecake", price: "R55" },
        { name: "Chocolate Brownies", price: "R40" },
        { name: "Carrot Cake", price: "R50" },
        { name: "Lemon Meringue", price: "R50" },
        { name: "Muffins (Various Flavors)", price: "R35" }
      ]
    },
    {
      title: "Light Meals",
      icon: <UtensilsCrossed className="h-6 w-6" />,
      items: [
        { name: "Farmhouse Breakfast", price: "R85" },
        { name: "Gourmet Sandwiches", price: "R65" },
        { name: "Fresh Garden Salad", price: "R75" },
        { name: "Quiche of the Day", price: "R70" },
        { name: "Kids Meal Box", price: "R55" },
        { name: "Cheese & Charcuterie Platter", price: "R120" }
      ]
    }
  ];

  const produce = [
    {
      name: "Fresh Strawberries",
      description: "Pick-your-own or pre-packed punnet",
      price: "R80/kg",
      season: "Nov - Apr",
      image: "https://images.unsplash.com/photo-1616690602454-882bbb363daa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJpZXMlMjBmcmVzaCUyMHByb2R1Y2V8ZW58MXx8fHwxNzcxNTA2OTQwfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Homemade Strawberry Jam",
      description: "Made from our farm-fresh berries",
      price: "R65/jar",
      season: "Year-round",
      image: "https://images.unsplash.com/photo-1626371972453-9d3041d2c1db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJ5JTIwcGlja2luZyUyMGZpZWxkfGVufDF8fHx8MTc3MTUwNjkzOHww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Farm Honey",
      description: "Raw, unfiltered local honey",
      price: "R80/500g",
      season: "Year-round",
      image: "https://images.unsplash.com/photo-1634428927683-aa28ff463204?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydXN0aWMlMjBmYXJtJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc3MTUwNjk0MHww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Seasonal Preserves",
      description: "Various fruit jams and chutneys",
      price: "From R60",
      season: "Year-round",
      image: "https://images.unsplash.com/photo-1692732908532-080b1200be15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtJTIwbW91bnRhaW4lMjBzY2VuaWMlMjB2aWV3fGVufDF8fHx8MTc3MTUwNjkzOHww&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1763626343508-d7f9571e1d48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydXN0aWMlMjBjYWZlJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NzE1MDY5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Tea Garden"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Tea Garden & Produce</h1>
          <p className="text-xl md:text-2xl">Farm-Fresh Flavors in a Scenic Setting</p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Coffee className="h-16 w-16 mx-auto mb-6 text-emerald-700" />
            <h2 className="text-4xl font-bold text-stone-900 mb-6">Welcome to Our Tea Garden</h2>
            <p className="text-lg text-stone-600 leading-relaxed mb-6">
              Nestled among the strawberry fields with stunning mountain views, our charming tea garden is the perfect spot to relax and refuel. Enjoy freshly brewed coffee, homemade cakes, and light meals made with love and local ingredients.
            </p>
            <p className="text-md text-stone-500 leading-relaxed">
              Whether you're stopping by after a hike, taking a break from strawberry picking, or simply looking for a peaceful spot to enjoy good food and great company, our tea garden welcomes you with open arms.
            </p>
          </div>
        </div>
      </section>

      {/* Opening Hours */}
      <section className="py-12 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <Clock className="h-10 w-10 text-emerald-700" />
                  <div>
                    <h3 className="text-2xl font-bold text-stone-900">Opening Hours</h3>
                    <p className="text-stone-600">Visit us for breakfast, lunch, or a coffee break</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <p className="font-bold text-stone-900 mb-2">Monday - Friday</p>
                    <p className="text-stone-600">9:00 AM - 4:00 PM</p>
                  </div>
                  <div>
                    <p className="font-bold text-stone-900 mb-2">Saturday - Sunday</p>
                    <p className="text-stone-600">8:00 AM - 5:00 PM</p>
                  </div>
                  <div>
                    <p className="font-bold text-stone-900 mb-2">Public Holidays</p>
                    <p className="text-stone-600">8:00 AM - 5:00 PM</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">Our Menu</h2>
            <p className="text-xl text-stone-600">
              Delicious homemade treats and farm-fresh goodness
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {menuCategories.map((category, index) => (
              <Card key={index} className="bg-emerald-50">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6 text-emerald-700">
                    {category.icon}
                    <h3 className="text-2xl font-bold text-stone-900">{category.title}</h3>
                  </div>
                  <div className="space-y-4">
                    {category.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-start">
                        <span className="text-stone-700">{item.name}</span>
                        <span className="font-bold text-emerald-700 ml-2">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-sm text-stone-500 italic">
              Menu items and prices subject to change. Special dietary requirements? Please ask our staff.
            </p>
          </div>
        </div>
      </section>

      {/* Farm Produce */}
      <section className="py-16 bg-stone-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-emerald-400" />
            <h2 className="text-4xl font-bold mb-4">Farm Produce for Sale</h2>
            <p className="text-xl text-stone-300">
              Take home a taste of Helderberg Farm
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {produce.map((product, index) => (
              <Card key={index} className="overflow-hidden bg-white">
                <div className="relative h-48">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-3 right-3 bg-emerald-600 text-white">
                    {product.season}
                  </Badge>
                </div>
                <CardContent className="p-5">
                  <h4 className="font-bold text-stone-900 text-lg mb-2">{product.name}</h4>
                  <p className="text-sm text-stone-600 mb-3">{product.description}</p>
                  <p className="text-xl font-bold text-emerald-700">{product.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Special Features */}
      <section className="py-16 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-stone-900 mb-4">Why Visit Our Tea Garden?</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center bg-white">
                <CardContent className="p-8">
                  <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Leaf className="h-8 w-8 text-emerald-700" />
                  </div>
                  <h3 className="text-xl font-bold text-stone-900 mb-3">Farm Fresh</h3>
                  <p className="text-stone-600">
                    All our produce is sourced locally and many items are grown right here on our farm.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center bg-white">
                <CardContent className="p-8">
                  <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Coffee className="h-8 w-8 text-emerald-700" />
                  </div>
                  <h3 className="text-xl font-bold text-stone-900 mb-3">Artisan Quality</h3>
                  <p className="text-stone-600">
                    Every cake, pastry, and preserve is lovingly handmade using traditional recipes.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center bg-white">
                <CardContent className="p-8">
                  <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <UtensilsCrossed className="h-8 w-8 text-emerald-700" />
                  </div>
                  <h3 className="text-xl font-bold text-stone-900 mb-3">Scenic Setting</h3>
                  <p className="text-stone-600">
                    Enjoy your meal with breathtaking views of the Helderberg Mountains.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal Alert */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-emerald-700 text-white border-0">
              <CardContent className="p-8 text-center">
                <Leaf className="h-12 w-12 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-3">Strawberry Season Special!</h3>
                <p className="text-lg text-emerald-100 mb-6">
                  From November to April, enjoy our special strawberry menu featuring fresh strawberry milkshakes, strawberry pancakes, and our famous strawberry shortcake!
                </p>
                <Button asChild size="lg" className="bg-white text-emerald-700 hover:bg-emerald-50">
                  <Link to="/contact">Visit Us Today</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-stone-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-stone-900 mb-4">Ready for a Farm-Fresh Experience?</h2>
          <p className="text-xl text-stone-600 mb-8 max-w-2xl mx-auto">
            Visit our tea garden for delicious food, great coffee, and stunning views. No booking required—just drop in!
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="bg-emerald-700 hover:bg-emerald-800">
              <Link to="/contact">Get Directions</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/activities">Explore Activities</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
