import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Coffee, Users, Truck, Award } from "lucide-react"

export default function WholesalePage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="bg-off-white shadow-sm p-6">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-serif font-bold text-burnt-sienna">
            Sabbatical Coffee
          </Link>
          <div className="flex gap-6">
            <Link href="/" className="text-olive hover:text-burnt-sienna transition-colors">
              Home
            </Link>
            <Link href="/order" className="text-olive hover:text-burnt-sienna transition-colors">
              Order
            </Link>
            <Link href="/wholesale" className="text-burnt-sienna font-semibold">
              Wholesale
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 text-center">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-burnt-sienna mb-6">Wholesale Partnership</h1>
          <p className="text-lg text-olive leading-relaxed mb-8">
            Join our community of cafes, restaurants, and retailers who share our commitment to exceptional coffee and
            ethical sourcing. Let's create meaningful connections through every cup we serve together.
          </p>
          <Button
            size="lg"
            className="bg-burnt-sienna hover:bg-burnt-sienna/90 text-cream font-semibold px-8 py-4 text-lg"
          >
            Start Partnership
          </Button>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-off-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-serif font-bold text-burnt-sienna text-center mb-12">
            Why Partner with Sabbatical Coffee?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center border-0 shadow-lg">
              <CardHeader>
                <Coffee className="w-12 h-12 text-burnt-sienna mx-auto mb-4" />
                <CardTitle className="text-burnt-sienna font-serif">Premium Quality</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-olive">
                  Small-batch roasted beans sourced directly from sustainable farms
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg">
              <CardHeader>
                <Users className="w-12 h-12 text-burnt-sienna mx-auto mb-4" />
                <CardTitle className="text-burnt-sienna font-serif">Community Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-olive">
                  Supporting local businesses and building lasting relationships
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg">
              <CardHeader>
                <Truck className="w-12 h-12 text-burnt-sienna mx-auto mb-4" />
                <CardTitle className="text-burnt-sienna font-serif">Reliable Supply</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-olive">
                  Consistent delivery schedules and flexible ordering options
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg">
              <CardHeader>
                <Award className="w-12 h-12 text-burnt-sienna mx-auto mb-4" />
                <CardTitle className="text-burnt-sienna font-serif">Training & Support</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-olive">
                  Barista training, brewing guides, and ongoing partnership support
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-serif font-bold text-burnt-sienna text-center mb-12">Wholesale Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 border-olive/20">
              <CardHeader className="text-center">
                <CardTitle className="text-xl font-serif text-burnt-sienna">Starter</CardTitle>
                <CardDescription className="text-olive">5-25 lbs/month</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-burnt-sienna mb-4">$12/lb</div>
                <ul className="text-olive space-y-2 text-sm">
                  <li>• 15% off retail pricing</li>
                  <li>• Monthly delivery</li>
                  <li>• Basic brewing support</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-burnt-sienna bg-burnt-sienna/5">
              <CardHeader className="text-center">
                <CardTitle className="text-xl font-serif text-burnt-sienna">Partner</CardTitle>
                <CardDescription className="text-olive">25-100 lbs/month</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-burnt-sienna mb-4">$10/lb</div>
                <ul className="text-olive space-y-2 text-sm">
                  <li>• 25% off retail pricing</li>
                  <li>• Bi-weekly delivery</li>
                  <li>• Barista training included</li>
                  <li>• Custom blend options</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-olive/20">
              <CardHeader className="text-center">
                <CardTitle className="text-xl font-serif text-burnt-sienna">Enterprise</CardTitle>
                <CardDescription className="text-olive">100+ lbs/month</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-burnt-sienna mb-4">$8/lb</div>
                <ul className="text-olive space-y-2 text-sm">
                  <li>• 35% off retail pricing</li>
                  <li>• Weekly delivery</li>
                  <li>• Full training program</li>
                  <li>• Exclusive blends</li>
                  <li>• Marketing support</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-off-white">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl font-serif font-bold text-burnt-sienna text-center mb-12">
            Let's Start a Conversation
          </h2>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-8">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="text-burnt-sienna font-semibold">
                      First Name
                    </Label>
                    <Input id="firstName" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="text-burnt-sienna font-semibold">
                      Last Name
                    </Label>
                    <Input id="lastName" className="mt-1" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email" className="text-burnt-sienna font-semibold">
                    Email Address
                  </Label>
                  <Input id="email" type="email" className="mt-1" />
                </div>

                <div>
                  <Label htmlFor="business" className="text-burnt-sienna font-semibold">
                    Business Name
                  </Label>
                  <Input id="business" className="mt-1" />
                </div>

                <div>
                  <Label htmlFor="businessType" className="text-burnt-sienna font-semibold">
                    Business Type
                  </Label>
                  <Input id="businessType" placeholder="Cafe, Restaurant, Grocery Store, etc." className="mt-1" />
                </div>

                <div>
                  <Label htmlFor="volume" className="text-burnt-sienna font-semibold">
                    Expected Monthly Volume (lbs)
                  </Label>
                  <Input id="volume" className="mt-1" />
                </div>

                <div>
                  <Label htmlFor="message" className="text-burnt-sienna font-semibold">
                    Tell us about your business and coffee needs
                  </Label>
                  <Textarea id="message" rows={4} className="mt-1" />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-burnt-sienna hover:bg-burnt-sienna/90 text-cream font-semibold py-3"
                >
                  Submit Partnership Inquiry
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Current Partners */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-serif font-bold text-burnt-sienna mb-12">Our Wholesale Partners</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            <Image
              src="/placeholder.svg?height=80&width=160"
              alt="Mountain View Cafe"
              width={160}
              height={80}
              className="mx-auto"
            />
            <Image
              src="/placeholder.svg?height=80&width=160"
              alt="Riverside Bistro"
              width={160}
              height={80}
              className="mx-auto"
            />
            <Image
              src="/placeholder.svg?height=80&width=160"
              alt="Corner Market"
              width={160}
              height={80}
              className="mx-auto"
            />
            <Image
              src="/placeholder.svg?height=80&width=160"
              alt="Urban Grounds"
              width={160}
              height={80}
              className="mx-auto"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-burnt-sienna text-cream py-12 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h3 className="text-2xl font-serif font-bold mb-4">Sabbatical Coffee</h3>
          <p className="text-cream/80 mb-6">Taking time to savor what matters most</p>
          <div className="flex justify-center gap-6">
            <Link href="/" className="hover:text-cream/80 transition-colors">
              Home
            </Link>
            <Link href="/order" className="hover:text-cream/80 transition-colors">
              Order
            </Link>
            <Link href="/wholesale" className="hover:text-cream/80 transition-colors">
              Wholesale
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
