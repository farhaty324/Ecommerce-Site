const categories = [
  "Automobiles",
  "Clothes and wear",
  "Home interiors",
  "Computer and tech",
  "Tools, equipments",
  "Sports and outdoor",
  "Animal and pets",
  "Machinery tools",
  "More category"
]

export default function SidebarCategories() {

  return (

    <div className="h-full p-3">

      {categories.map((item, i) => (

        <div
          key={i}
          className={`px-3 py-2 text-sm rounded cursor-pointer ${
            i === 0
              ? "bg-blue-100 text-blue-700 font-medium"
              : "hover:bg-gray-100"
          }`}
        >
          {item}
        </div>

      ))}

    </div>

  )
}