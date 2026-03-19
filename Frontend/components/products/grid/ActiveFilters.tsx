import { X } from "lucide-react"

export default function ActiveFilters() {

  const filters = [
    "Samsung",
    "Apple",
    "Poco",
    "Metallic",
    "4 star"
  ]

  return (

    <div className="flex items-center flex-wrap gap-2 mt-4">

      {filters.map((filter) => (

        <div
          key={filter}
          className="flex items-center gap-2 border border-[#0D6EFD] bg-blue px-3 py-[6px] text-[13px] text-[#505050] rounded"
        >

          <span>{filter}</span>

          <button className="text-gray-400 hover:text-gray-600 transition">
            <X size={14}/>
          </button>

        </div>

      ))}

      {/* Clear Filter */}

      <button className="ml-2 text-[13px] text-[#0D6EFD] hover:underline">

        Clear all filter

      </button>

    </div>

  )

}