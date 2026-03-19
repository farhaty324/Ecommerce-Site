import { FaThLarge, FaBars } from "react-icons/fa"
import Link from "next/link"
export default function ProductToolbar() {

  return (

    <div className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3 mb-4">

      {/* LEFT TEXT */}

      <p className="text-sm text-gray-600">
        <span className="font-semibold text-gray-800">12,911</span> items in <span className="font-medium">Mobile accessory</span>
      </p>


      {/* RIGHT CONTROLS */}

      <div className="flex items-center gap-4">

        {/* VERIFIED CHECKBOX */}

        <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">

          <input
            type="checkbox"
            className="w-4 h-4 accent-blue-600"
          />

          Verified only

        </label>


        {/* SORT SELECT */}

        <select className="border border-gray-300 rounded-md px-3 py-1.5 text-sm text-gray-700 bg-white">

          <option>Featured</option>

          <option>Price: Low to High</option>

          <option>Price: High to Low</option>

        </select>


        {/* GRID LIST TOGGLE */}

        <div className="flex border border-gray-300 rounded-md overflow-hidden">
          <Link href="/products">
           <button className="px-3 py-2 hover:bg-gray-100">
            <FaThLarge className="text-gray-600" />
          </button>
          </Link>

         <Link href="/products/grid">
         <button className="px-3 py-2 border-l hover:bg-gray-100">
            <FaBars className="text-gray-600" />
          </button>
          </Link>

        </div>

        <div className="flex border rounded overflow-hidden">

        </div>

      </div>

    </div>

  )

}