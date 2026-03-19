// ServiceCard.tsx
import { ReactNode } from "react";
type ServiceCardProps = {
  title: string
  image: string
  icon: ReactNode
}

export default function ServiceCard({ title, image, icon }: ServiceCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded overflow-hidden hover:shadow-md transition relative">
      {/* IMAGE */}
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-36 object-cover"
        />

        {/* ICON */}
        <div className="absolute bottom-4 right-4 bg-blue-600 text-white p-3 rounded-full shadow">
          {icon}
        </div>
      </div>

      {/* TITLE */}
      <div className="p-4 pt-6 text-black font-medium text-center text-sm font-sans relative -mt-4" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
        {title}
      </div>
    </div>
  )
}