import { ReactNode } from "react";
import { FaSearch, FaPencilAlt, FaPaperPlane, FaShieldAlt } from "react-icons/fa"
import ServiceCard from "../shared/ServiceCard"

type Service = {
  title: string
  image: string
  icon: ReactNode
}

const services: Service[] = [
  {
    title: "Source from Industry Hubs",
    image: "/assets/backgrounds/1.png",
    icon: <FaSearch size={16} />,
  },
  {
    title: "Customize Your Products",
    image: "/assets/backgrounds/2.png",
    icon: <FaPencilAlt size={16} />,
  },
  {
    title: "Fast, reliable shipping",
    image: "/assets/backgrounds/3.png",
    icon: <FaPaperPlane size={16} />,
  },
  {
    title: "Product monitoring and inspection",
    image: "/assets/backgrounds/4.png",
    icon: <FaShieldAlt size={16} />,
  },
]

export default function ServicesSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 mt-12">
      <h2 className="text-3xl font-bold text-black-900 mb-8 text-left font-sans">
        Our extra services
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            title={service.title}
            image={service.image}
            icon={service.icon}
          />
        ))}
      </div>
    </section>
  )
}