"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { ShoppingCart, Plus, Minus } from "lucide-react"

interface Coffee {
  id: string
  name: string
  description: string
  flavorNotes: string[]
  price: number
  image: string
}

const coffees: Coffee[] = [
  {
    id: "early-light",
    name: "Early Light",
    description:
      "A bright, vibrant light roast that captures the essence of dawn. Perfect for those quiet morning moments of reflection.",
    flavorNotes: ["Citrus", "Floral", "Honey"],
    price: 18,
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: "golden-hour",
    name: "Golden Hour",
    description:
      "Our signature medium roast balances brightness with body, like the perfect moment when day meets evening.",
    flavorNotes: ["Caramel", "Nuts", "Dark Chocolate"],
    price: 19,
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: "campfire",
    name: "Campfire",
    description:
      "A bold dark roast that evokes memories of gathering around the fire, sharing stories under starlit skies.",
    flavorNotes: ["Smoke", "Cedar", "Dark Chocolate"],
    price: 20,
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: "night-watch",
    name: "Night Watch",
    description: "Our richest espresso blend, crafted for those who find solace in the quiet hours of contemplation.",
    flavorNotes: ["Molasses", "Spice", "Cocoa"],
    price: 22,
    image: "/placeholder.svg?height=300&width=400",
  },
]

export default function OrderPage() {
  const [cart, setCart] = useState<{ [key: string]: { quantity: number; subscription: boolean } }>({})
  const [cartOpen, setCartOpen] = useState(false)

  const addToCart = (coffeeId: string, subscription = false) => {
    setCart((prev) => ({
      ...prev,
      [coffeeId]: {
        quantity: (prev[coffeeId]?.quantity || 0) + 1,
        subscription,
      },
    }))
  }

  const updateQuantity = (coffeeId: string, change: number) => {
    setCart((prev) => {
      const current = prev[coffeeId]
      if (!current) return prev

      const newQuantity = current.quantity + change
      if (newQuantity <= 0) {
        const { [coffeeId]: removed, ...rest } = prev
        return rest
      }

      return {
        ...prev,
        [coffeeId]: { ...current, quantity: newQuantity },
      }
    })
  }

  const getTotalItems = () => {
    return Object.values(cart).reduce((sum, item) => sum + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return Object.entries(cart).reduce((sum, [coffeeId, item]) => {
      const coffee = coffees.find((c) => c.id === coffeeId)
      return sum + (coffee?.price || 0) * item.quantity
    }, 0)
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="bg-off-white shadow-sm p-6 sticky top-0 z-20">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-serif font-bold text-burnt-sienna">
            Sabbatical Coffee
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/" className="text-olive hover:text-burnt-sienna transition-colors">
              Home
            </Link>
            <Link href="/order" className="text-burnt-sienna font-semibold">
              Order
            </Link>
            <Link href="/wholesale" className="text-olive hover:text-burnt-sienna transition-colors">
              Wholesale
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCartOpen(!cartOpen)}
              className="relative border-burnt-sienna text-burnt-sienna hover:bg-burnt-sienna hover:text-cream"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Cart ({getTotalItems()})
            </Button>
          </div>
        </div>
      </nav>

      {/* Cart Sidebar */}
      {cartOpen && (
        <div className="fixed inset-0 z-30 bg-black/50" onClick={() => setCartOpen(false)}>
          <div
            className="absolute right-0 top-0 h-full w-96 bg-off-white shadow-xl p-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-serif font-bold text-burnt-sienna mb-4">Your Cart</h3>
            {Object.keys(cart).length === 0 ? (
              <p className="text-olive">Your cart is empty</p>
            ) : (
              <>
                {Object.entries(cart).map(([coffeeId, item]) => {
                  const coffee = coffees.find((c) => c.id === coffeeId)
                  if (!coffee) return null

                  return (
                    <div key={coffeeId} className="border-b border-olive/20 pb-4 mb-4">
                      <h4 className="font-semibold text-burnt-sienna">{coffee.name}</h4>
                      <p className="text-sm text-olive mb-2">
                        ${coffee.price} {item.subscription && "(Subscription)"}
                      </p>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(coffeeId, -1)}
                          className="w-8 h-8 p-0"
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(coffeeId, 1)}
                          className="w-8 h-8 p-0"
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
                <div className="mt-6 pt-4 border-t border-olive/20">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-semibold text-burnt-sienna">Total:</span>
                    <span className="font-bold text-burnt-sienna">${getTotalPrice()}</span>
                  </div>
                  <Button className="w-full bg-burnt-sienna hover:bg-burnt-sienna/90 text-cream">Checkout</Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Header */}
      <section className="py-16 px-4 text-center">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-burnt-sienna mb-6">Our Coffee Collection</h1>
          <p className="text-lg text-olive leading-relaxed">
            Each blend tells a story of its origin, crafted with care and roasted to perfection. Choose your companion
            for those moments of pause and reflection.
          </p>
        </div>
      </section>

      {/* Coffee Grid */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {coffees.map((coffee) => (
              <Card key={coffee.id} className="overflow-hidden shadow-lg border-0 bg-off-white">
                <div className="aspect-video relative">
                  <Image src={coffee.image || "/placeholder.svg"} alt={coffee.name} fill className="object-cover" />
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl font-serif text-burnt-sienna">{coffee.name}</CardTitle>
                  <CardDescription className="text-olive text-base leading-relaxed">
                    {coffee.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <h4 className="font-semibold text-burnt-sienna mb-2">Flavor Notes:</h4>
                    <div className="flex flex-wrap gap-2">
                      {coffee.flavorNotes.map((note) => (
                        <Badge key={note} variant="secondary" className="bg-olive/10 text-olive border-olive/20">
                          {note}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-burnt-sienna">${coffee.price}</span>
                    <span className="text-sm text-olive">12oz bag</span>
                  </div>

                  <div className="space-y-3">
                    <Button
                      onClick={() => addToCart(coffee.id, false)}
                      className="w-full bg-burnt-sienna hover:bg-burnt-sienna/90 text-cream font-semibold"
                    >
                      Add to Cart - One Time
                    </Button>
                    <Button
                      onClick={() => addToCart(coffee.id, true)}
                      variant="outline"
                      className="w-full border-olive text-olive hover:bg-olive hover:text-cream"
                    >
                      Subscribe & Save 15%
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-burnt-sienna text-cream py-12 px-4 mt-20">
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
