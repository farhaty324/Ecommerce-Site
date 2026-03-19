import { FaChevronLeft, FaChevronRight } from "react-icons/fa"

export default function Pagination() {

  return (

    <div className="flex items-center justify-between mt-8">

      {/* LEFT SIDE (Items per page) */}

      <div className="flex items-center gap-2 text-sm text-gray-600">

        <span>Show</span>

        <select className="border rounded px-2 py-1 text-sm">
          <option>10</option>
          <option>20</option>
          <option>30</option>
        </select>

        <span>per page</span>

      </div>


      {/* RIGHT SIDE PAGINATION */}

      <div className="flex items-center gap-1">

        {/* PREVIOUS */}

        <button className="border rounded px-3 py-2 text-gray-500 hover:bg-gray-100">
          <FaChevronLeft />
        </button>


        {/* PAGE NUMBERS */}

        <button className="border rounded px-3 py-2 bg-blue-600 text-white">
          1
        </button>

        <button className="border rounded px-3 py-2 hover:bg-gray-100">
          2
        </button>

        <button className="border rounded px-3 py-2 hover:bg-gray-100">
          3
        </button>

        <button className="border rounded px-3 py-2 hover:bg-gray-100">
          4
        </button>


        {/* NEXT */}

        <button className="border rounded px-3 py-2 text-gray-500 hover:bg-gray-100">
          <FaChevronRight />
        </button>

      </div>

    </div>

  )

}