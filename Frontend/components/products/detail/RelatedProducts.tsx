export default function RelatedProducts() {

  const products = [
    {
      name: "Xiaomi Redmi 8 Original",
      price: "$32.00-$40.00",
      image: "/assets/Image/tech/phone.png",
    },
    {
      name: "Smart Watch Series 7",
      price: "$50.00-$70.00",
      image: "/assets/Image/tech/watch.png",
    },
    {
      name: "Wireless Headphones",
      price: "$15.00-$30.00",
      image: "/assets/Image/tech/headphones.png",
    },
    {
      name: "Laptop Backpack",
      price: "$20.00-$35.00",
      image: "/assets/Image/tech/backpack.png",
    },
    {
      name: "Gaming Mouse RGB",
      price: "$10.00-$18.00",
      image: "/assets/Image/tech/mouse.png",
    },
    {
      name: "Bluetooth Speaker",
      price: "$25.00-$45.00",
      image: "/assets/Image/tech/speaker.png",
    },
  ]

  return (

    <div className="bg-white border border-[#E5E7EB] rounded-lg p-6">

      <h2 className="text-[18px] font-semibold mb-6">
        Related products
      </h2>

      <div className="grid grid-cols-6 gap-4">

        {products.map((item, index) => (

          <div
            key={index}
            className="border rounded-lg p-4 hover:shadow-sm transition cursor-pointer"
          >

            <div className="bg-[#F7FAFC] rounded-lg flex items-center justify-center h-[120px] mb-3">

              <img
                src={item.image}
                className="h-[90px] object-contain"
              />

            </div>

            <p className="text-sm text-gray-700 leading-snug">
              {item.name}
            </p>

            <p className="text-gray-500 text-xs mt-1">
              {item.price}
            </p>

          </div>

        ))}

      </div>

    </div>

  )

}