import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-10 p-6">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-serif font-bold text-cream">Sabbatical Coffee</h1>
          <div className="flex gap-6">
            <Link href="/" className="text-cream hover:text-burnt-sienna transition-colors">
              Home
            </Link>
            <Link href="/order" className="text-cream hover:text-burnt-sienna transition-colors">
              Order
            </Link>
            <Link href="/wholesale" className="text-cream hover:text-burnt-sienna transition-colors">
              Wholesale
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Hand-poured coffee in rustic ceramic mug"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 text-center text-cream px-4">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">Sabbatical Coffee</h1>
          <p className="text-xl md:text-2xl font-light mb-8 max-w-2xl mx-auto">A Pause with Purpose</p>
          <Button
            asChild
            size="lg"
            className="bg-burnt-sienna hover:bg-burnt-sienna/90 text-cream font-semibold px-8 py-4 text-lg"
          >
            <Link href="/order">Order Coffee</Link>
          </Button>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-burnt-sienna mb-6">Our Story</h2>
            <p className="text-lg text-olive leading-relaxed">
              In 2019, our founder took a sabbatical year to step away from the rush of city life. Traveling through the
              highlands of Central America, she discovered something extraordinary: coffee grown with patience,
              harvested with care, and roasted with intention. Each cup told a story of the hands that grew it, the soil
              that nurtured it, and the community that cherished it.
            </p>
          </div>

          <div className="bg-off-white rounded-lg p-8 shadow-lg">
            <p className="text-olive text-lg leading-relaxed text-center italic">
              "Coffee became more than a morning ritual—it became a bridge to understanding the beauty of slowing down,
              of savoring moments, and of connecting with the stories behind what we consume."
            </p>
            <p className="text-burnt-sienna text-center mt-4 font-semibold">— Sarah Chen, Founder</p>
          </div>
        </div>
      </section>

      {/* Ethical Sourcing Section */}
      <section className="py-20 bg-off-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="order-2 md:order-1">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Coffee farmers in Central America"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl font-serif font-bold text-burnt-sienna mb-6">Grown with Purpose</h2>
              <p className="text-olive text-lg leading-relaxed mb-6">
                We partner directly with small-scale farmers and cooperatives who share our commitment to sustainable
                practices. Our beans are shade-grown, hand-picked at peak ripeness, and processed using traditional
                methods that have been passed down through generations.
              </p>
              <p className="text-olive text-lg leading-relaxed mb-6">
                Every batch is roasted in small quantities to preserve the unique characteristics of each origin. We
                believe in seasonal roasting—celebrating the natural rhythms of harvest and honoring the terroir that
                makes each coffee special.
              </p>
              <div className="flex flex-wrap gap-4">
                <span className="bg-olive text-cream px-4 py-2 rounded-full text-sm font-semibold">Direct Trade</span>
                <span className="bg-olive text-cream px-4 py-2 rounded-full text-sm font-semibold">Shade Grown</span>
                <span className="bg-olive text-cream px-4 py-2 rounded-full text-sm font-semibold">Small Batch</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-serif font-bold text-burnt-sienna mb-12">Trusted Partners</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            <Image
              src="/placeholder.svg?height=80&width=160"
              alt="Mountain View Co-op"
              width={160}
              height={80}
              className="mx-auto"
            />
            <Image
              src="/placeholder.svg?height=80&width=160"
              alt="Harvest Market"
              width={160}
              height={80}
              className="mx-auto"
            />
            <Image
              src="/placeholder.svg?height=80&width=160"
              alt="Local Grounds"
              width={160}
              height={80}
              className="mx-auto"
            />
            <Image
              src="/placeholder.svg?height=80&width=160"
              alt="Community Coffee"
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
