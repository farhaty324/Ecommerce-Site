import Image from "next/image"

export default function HeroSection() {

  return (

    <div className="relative overflow-hidden rounded-lg h-[400px]"> {/* increased height */}

      <Image
        src="/assets/backgrounds/hero.png"
        alt="hero"
        fill
        className="object-cover object-center" 
      />

      <div className="absolute left-8 top-12">

        <p className="text-lg">
          Latest trending
        </p>

        <h2 className="text-3xl font-bold mb-4">
          Electronic items
        </h2>

        <button className="bg-white px-5 py-2 rounded text-sm shadow">
          Learn more
        </button>

      </div>

    </div>

  )
}