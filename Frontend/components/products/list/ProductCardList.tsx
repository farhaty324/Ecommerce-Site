import { FaHeart, FaStar } from "react-icons/fa"

type Props = {
  title: string
  price: string
  image: string
}

export default function ProductCardList({ title, price, image }: Props) {

  return (

    <div className="flex bg-white border border-gray-200 rounded-lg p-5 relative hover:shadow-sm transition">

      {/* PRODUCT IMAGE */}

      <div className="w-[180px] flex items-center justify-center">

        <img
          src={image}
          className="w-[150px] h-[150px] object-contain"
        />

      </div>


      {/* PRODUCT DETAILS */}

      <div className="flex-1 pl-6">

        {/* TITLE */}

        <h3 className="text-[16px] font-semibold text-gray-800 mb-1">

          {title}

        </h3>


        {/* PRICE */}

        <div className="flex items-center gap-3">

          <span className="text-[20px] font-bold text-gray-900">

            {price}

          </span>

          <span className="text-gray-400 line-through text-sm">

            $1128.00

          </span>

        </div>


        {/* RATING */}

        <div className="flex items-center gap-2 mt-1">

          <div className="flex text-orange-400 text-sm">

            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />

          </div>

          <span className="text-orange-500 text-sm font-medium">

            7.5

          </span>

          <span className="text-gray-400 text-sm">

            • 154 orders

          </span>

          <span className="text-green-600 text-sm font-medium">

            Free Shipping

          </span>

        </div>


        {/* DESCRIPTION */}

        <p className="text-gray-500 text-sm mt-2 leading-relaxed max-w-[600px]">

          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

        </p>


        {/* VIEW DETAILS */}

        <button className="text-blue-600 text-sm font-medium mt-2 hover:underline">

          View details

        </button>

      </div>


      {/* WISHLIST BUTTON */}

      <button className="absolute right-5 top-5 border rounded-md p-2 text-gray-400 hover:text-blue-500 hover:border-blue-400">

        <FaHeart />

      </button>

    </div>

  )

}