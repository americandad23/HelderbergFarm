import { useState } from "react";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send,
  Facebook,
  Instagram,
  MessageCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import { Label } from "../components/ui/label";
import { toast } from "sonner";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    toast.success("Thank you! We'll be in touch soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-80 flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1668900016730-75a72135f96d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHNjZW5pY3xlbnwxfHx8fDE3NzE0MDQ1MDF8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Contact"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl md:text-2xl">We'd Love to Hear From You</p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8 text-emerald-700" />
                </div>
                <h3 className="font-bold text-stone-900 mb-2">Phone</h3>
                <a href="tel:0218554308" className="text-emerald-700 hover:text-emerald-800">
                  021 855 4308
                </a>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8 text-emerald-700" />
                </div>
                <h3 className="font-bold text-stone-900 mb-2">Email</h3>
                <a href="mailto:helderbergfarm@mweb.co.za" className="text-emerald-700 hover:text-emerald-800 text-sm">
                  helderbergfarm@mweb.co.za
                </a>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-emerald-700" />
                </div>
                <h3 className="font-bold text-stone-900 mb-2">Address</h3>
                <p className="text-stone-600 text-sm">
                  Somerset West<br />
                  Western Cape<br />
                  South Africa
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-emerald-700" />
                </div>
                <h3 className="font-bold text-stone-900 mb-2">Hours</h3>
                <p className="text-stone-600 text-sm">
                  Mon-Fri: 9AM-5PM<br />
                  Weekends: 8AM-6PM<br />
                  Holidays: 8AM-6PM
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form and Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-3xl text-stone-900">Send Us a Message</CardTitle>
                  <p className="text-stone-600">
                    Have a question or want to book an event? Fill out the form below and we'll get back to you within 24 hours.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+27 123 456 789"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="What is your inquiry about?"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us more about your inquiry..."
                        rows={6}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full bg-emerald-700 hover:bg-emerald-800" size="lg">
                      <Send className="h-5 w-5 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Map and Additional Info */}
            <div className="space-y-6">
              {/* Google Map */}
              <Card className="overflow-hidden">
                <CardHeader>
                  <CardTitle className="text-2xl text-stone-900">Find Us</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="h-96">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52738.66893174384!2d18.812707!3d-34.078753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc43f4c4e8c2a1%3A0x9da4a8089c4b1a3!2sSomerset%20West%2C%20Cape%20Town!5e0!3m2!1sen!2sza!4v1234567890"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Helderberg Farm Location"
                    ></iframe>
                  </div>
                </CardContent>
              </Card>

              {/* Directions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-stone-900">Getting Here</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-bold text-stone-900 mb-2">From Cape Town:</h4>
                    <p className="text-stone-600 text-sm">
                      Take the N2 towards Somerset West. Exit at Somerset West and follow signs to Helderberg Mountain. The farm is located at the foot of the mountain with clear signage from the main road.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 mb-2">Parking:</h4>
                    <p className="text-stone-600 text-sm">
                      Free parking available on-site. Large vehicle and bus parking by arrangement.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 mb-2">GPS Coordinates:</h4>
                    <p className="text-stone-600 text-sm font-mono">
                      -34.078753, 18.812707
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-stone-900">Follow Us</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-stone-600 mb-4">
                    Stay updated with our latest news, events, and special offers on social media!
                  </p>
                  <div className="flex gap-4">
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                      aria-label="Facebook"
                    >
                      <Facebook className="h-6 w-6" />
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-12 h-12 bg-pink-600 text-white rounded-full hover:bg-pink-700 transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram className="h-6 w-6" />
                    </a>
                    <a
                      href="https://wa.me/27123456789"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-12 h-12 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors"
                      aria-label="WhatsApp"
                    >
                      <MessageCircle className="h-6 w-6" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-stone-900 mb-4">Frequently Asked Questions</h2>
              <p className="text-lg text-stone-600">
                Quick answers to common questions
              </p>
            </div>

            <div className="space-y-4">
              <Card className="bg-white">
                <CardContent className="p-6">
                  <h3 className="font-bold text-stone-900 mb-2">Do I need to book in advance?</h3>
                  <p className="text-stone-600">
                    For activities like strawberry picking, hiking, and the tea garden, no booking is required—just drop in during our opening hours! However, paintball, laser tag, and venue hire require advance booking.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardContent className="p-6">
                  <h3 className="font-bold text-stone-900 mb-2">Is the farm pet-friendly?</h3>
                  <p className="text-stone-600">
                    Yes! Well-behaved dogs on leashes are welcome on our hiking trails and in picnic areas. Please note that pets are not allowed in the tea garden or play park areas.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardContent className="p-6">
                  <h3 className="font-bold text-stone-900 mb-2">What should I bring for a visit?</h3>
                  <p className="text-stone-600">
                    We recommend comfortable walking shoes, sun protection, water bottles, and a camera to capture the beautiful scenery! For strawberry picking, bring containers or purchase baskets on-site.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardContent className="p-6">
                  <h3 className="font-bold text-stone-900 mb-2">Are there facilities for children?</h3>
                  <p className="text-stone-600">
                    Absolutely! We have a dedicated play park, family-friendly hiking trails, and child-friendly menu options in our tea garden. The farm is designed with families in mind.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardContent className="p-6">
                  <h3 className="font-bold text-stone-900 mb-2">Can I bring my own food?</h3>
                  <p className="text-stone-600">
                    Yes, you're welcome to bring your own picnic to enjoy in our designated picnic areas. We also have a tea garden offering fresh food and beverages if you prefer.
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