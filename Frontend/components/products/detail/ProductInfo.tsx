export default function ProductInfo() {

  return (

    <div className="w-full">

      {/* STOCK */}
      <p className="text-[#00B517] text-[14px] font-medium mb-2">
        In stock
      </p>

      {/* PRODUCT TITLE */}
      <h1 className="text-[20px] font-semibold text-[#1C1C1C] leading-[28px] mb-3">
        Mens Long Sleeve T-shirt Cotton Base Layer Slim Muscle
      </h1>

      {/* RATING SECTION */}
      <div className="flex items-center gap-4 text-[14px] mb-5">

        <div className="text-[#FF9017]">
          ★★★★☆
        </div>

        <span className="text-[#FF9017] font-medium">
          9.3
        </span>

        <span className="text-gray-500">
          32 reviews
        </span>

        <span className="text-gray-400">
          154 sold
        </span>

      </div>

      {/* PRICE TIERS */}
      <div className="border border-[#E5E7EB] rounded-md overflow-hidden mb-6">

        <div className="grid grid-cols-3 text-center">

          <div className="p-4 border-r border-[#E5E7EB] bg-[#FFF0DF]">
            <p className="text-[18px] font-semibold text-[#FA3434]">
              $98.00
            </p>
            <p className="text-[13px] text-gray-500 mt-1">
              50-100 pcs
            </p>
          </div>

          <div className="p-4 border-r border-[#E5E7EB]">
            <p className="text-[18px] font-semibold text-[#1C1C1C]">
              $90.00
            </p>
            <p className="text-[13px] text-gray-500 mt-1">
              100-700 pcs
            </p>
          </div>

          <div className="p-4">
            <p className="text-[18px] font-semibold text-[#1C1C1C]">
              $78.00
            </p>
            <p className="text-[13px] text-gray-500 mt-1">
              700+ pcs
            </p>
          </div>

        </div>

      </div>

      {/* PRODUCT DETAILS TABLE */}
      <div className="space-y-3 text-[14px]">

        <div className="flex">
          <span className="w-[150px] text-gray-500">
            Price:
          </span>
          <span className="text-[#1C1C1C]">
            Negotiable
          </span>
        </div>

        <div className="flex">
          <span className="w-[150px] text-gray-500">
            Type:
          </span>
          <span className="text-[#1C1C1C]">
            Classic shoes
          </span>
        </div>

        <div className="flex">
          <span className="w-[150px] text-gray-500">
            Material:
          </span>
          <span className="text-[#1C1C1C]">
            Plastic material
          </span>
        </div>

        <div className="flex">
          <span className="w-[150px] text-gray-500">
            Design:
          </span>
          <span className="text-[#1C1C1C]">
            Modern nice
          </span>
        </div>

        <div className="flex">
          <span className="w-[150px] text-gray-500">
            Customization:
          </span>
          <span className="text-[#1C1C1C]">
            Customized logo and design custom packages
          </span>
        </div>

        <div className="flex">
          <span className="w-[150px] text-gray-500">
            Protection:
          </span>
          <span className="text-[#1C1C1C]">
            Refund Policy
          </span>
        </div>

        <div className="flex">
          <span className="w-[150px] text-gray-500">
            Warranty:
          </span>
          <span className="text-[#1C1C1C]">
            2 years full warranty
          </span>
        </div>

      </div>

    </div>

  )

}