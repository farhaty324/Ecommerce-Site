import Image from "next/image"
import { Heart } from "lucide-react"
import Link from "next/link"

type Props = {
  id: number
  title: string
  price: number
  oldPrice: number
  rating: number
  orders: number
  image: string
}

export default function ProductCardGrid({
  id,
  title,
  price,
  oldPrice,
  rating,
  orders,
  image,
}: Props) {
  return (

    <div className="bg-white border border-[#E5E7EB] rounded-md overflow-hidden hover:shadow-sm transition">

      {/* IMAGE AREA */}
      <div className="relative bg-[#F7F7F7] flex items-center justify-center h-[200px]">

        <Image
          src={image}
          alt={title}
          width={180}
          height={180}
          className="object-contain"
        />

        {/* Wishlist */}
        <button className="absolute top-3 right-3 bg-white border rounded-full p-2 hover:bg-gray-50">
          <Heart size={16} className="text-gray-500" />
        </button>

      </div>

      {/* CARD CONTENT */}
      <div className="p-4">

        {/* PRICE */}
        <div className="flex items-center gap-2 mb-1">

          <span className="text-[18px] font-semibold text-[#1C1C1C]">
            ${price.toFixed(2)}
          </span>

          <span className="text-[14px] text-gray-400 line-through">
            ${oldPrice.toFixed(2)}
          </span>

        </div>

        {/* RATING */}
        <div className="flex items-center gap-2 text-[14px] mb-2">

          <div className="text-[#FF9017]">
            ★★★★☆
          </div>

          <span className="text-[#FF9017] font-medium">
            {rating}
          </span>

          <span className="text-gray-400">
            • {orders} orders
          </span>

        </div>

        {/* TITLE */}
        <p className="text-[14px] text-[#505050] leading-[20px]">
          {title}
        </p>

        {/* VIEW PRODUCT BUTTON */}
        <Link href={`/product/${id}`}>
          <button className="mt-3 w-full bg-blue-600 text-white text-[14px] py-2 rounded hover:bg-blue-700 transition">
            View Product
          </button>
        </Link>

      </div>

    </div>

  )
}