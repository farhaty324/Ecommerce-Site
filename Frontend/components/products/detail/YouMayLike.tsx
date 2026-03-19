export default function YouMayLike() {

  const products = [
    {
      name: "Men Blazers Sets",
      price: "$7.00 - $99.50",
      image: "/assets/Image/tech/headphones.png",
    },
    {
      name: "Smart Watch",
      price: "$9.00",
      image: "/assets/Image/tech/phone.png",
    },
    {
      name: "Wireless Earbuds",
      price: "$15.00",
      image: "/assets/Image/tech/phone3.png",
    },
    {
      name: "Gaming Mouse",
      price: "$12.00",
      image: "/assets/Image/tech/mouse.png",
    },
    {
      name: "Portable Speaker",
      price: "$18.00",
      image: "/assets/Image/tech/speaker.png",
    },
  ]

  return (

    <div className="bg-white border border-[#E5E7EB] rounded-lg p-4">

      <h3 className="text-[16px] font-semibold mb-4">
        You may like
      </h3>

      <div className="space-y-4">

        {products.map((item, index) => (

          <div
            key={index}
            className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded"
          >

            <div className="w-[60px] h-[60px] bg-[#F7FAFC] rounded flex items-center justify-center">

              <img
                src={item.image}
                className="h-[45px] object-contain"
              />

            </div>

            <div>

              <p className="text-sm text-gray-700 leading-tight">
                {item.name}
              </p>

              <p className="text-xs text-gray-500 mt-1">
                {item.price}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>

  )

}