import { FaStar } from "react-icons/fa"

export default function FilterSidebar() {

  return (

    <aside className="bg-white border border-gray-200 rounded-lg p-5 space-y-6">

      {/* CATEGORY */}

      <div>

        <h3 className="font-semibold text-gray-800 mb-3">
          Category
        </h3>

        <ul className="space-y-2 text-sm text-gray-600">

          <li className="hover:text-blue-600 cursor-pointer">
            Mobile accessory
          </li>

          <li className="hover:text-blue-600 cursor-pointer">
            Electronics
          </li>

          <li className="hover:text-blue-600 cursor-pointer">
            Smartphones
          </li>

          <li className="hover:text-blue-600 cursor-pointer">
            Modern tech
          </li>

          <li className="text-blue-600 cursor-pointer">
            See all
          </li>

        </ul>

      </div>

      <hr />

      {/* BRANDS */}

      <div>

        <h3 className="font-semibold text-gray-800 mb-3">
          Brands
        </h3>

        <div className="space-y-2 text-sm text-gray-600">

          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Samsung
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Apple
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Huawei
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Poco
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Lenovo
          </label>

          <button className="text-blue-600 text-sm">
            See all
          </button>

        </div>

      </div>

      <hr />

      {/* FEATURES */}

      <div>

        <h3 className="font-semibold text-gray-800 mb-3">
          Features
        </h3>

        <div className="space-y-2 text-sm text-gray-600">

          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Metallic
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Plastic cover
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" />
            8GB Ram
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Super power
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Large Memory
          </label>

          <button className="text-blue-600 text-sm">
            See all
          </button>

        </div>

      </div>

      <hr />

      {/* PRICE RANGE */}

      <div>

        <h3 className="font-semibold text-gray-800 mb-3">
          Price range
        </h3>

        <input
          type="range"
          min="0"
          max="1000"
          className="w-full"
        />

        <div className="flex gap-2 mt-3">

          <input
            type="number"
            placeholder="Min"
            className="border rounded px-2 py-1 w-full text-sm"
          />

          <input
            type="number"
            placeholder="Max"
            className="border rounded px-2 py-1 w-full text-sm"
          />

        </div>

        <button className="mt-2 w-full bg-blue-600 text-white text-sm py-1 rounded">
          Apply
        </button>

      </div>

      <hr />

      {/* CONDITION */}

      <div>

        <h3 className="font-semibold text-gray-800 mb-3">
          Condition
        </h3>

        <div className="space-y-2 text-sm text-gray-600">

          <label className="flex items-center gap-2">
            <input type="radio" name="condition" />
            Any
          </label>

          <label className="flex items-center gap-2">
            <input type="radio" name="condition" />
            Refurbished
          </label>

          <label className="flex items-center gap-2">
            <input type="radio" name="condition" />
            Brand new
          </label>

          <label className="flex items-center gap-2">
            <input type="radio" name="condition" />
            Old items
          </label>

        </div>

      </div>

      <hr />

      {/* RATINGS */}

      <div>

        <h3 className="font-semibold text-gray-800 mb-3">
          Ratings
        </h3>

        <div className="space-y-2 text-sm">

          {[5,4,3,2].map((rating) => (

            <label key={rating} className="flex items-center gap-2 cursor-pointer">

              <input type="checkbox" />

              <div className="flex text-orange-400">

                {Array(rating).fill(0).map((_,i)=>(
                  <FaStar key={i}/>
                ))}

              </div>

            </label>

          ))}

        </div>

      </div>

    </aside>

  )

}