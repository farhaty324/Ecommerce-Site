type Product = {
  name: string
  description: string
  price: string
  image: string
}

const recommendedProducts: Product[] = [
  { name: "T-shirts with multiple colors", description: "For men, cotton material", price: "$10.30", image: "/assets/image/cloth/t-shirt.png" },
  { name: "Jeans shorts for men", description: "Blue color denim shorts", price: "$10.30", image: "/assets/image/cloth/wool upper.png" },
  { name: "Brown winter coat", description: "Medium size coat", price: "$12.50", image: "/assets/image/cloth/coat.png" },
  { name: "Jeans bag for travel", description: "Durable bag for men", price: "$34.00", image: "/assets/image/cloth/purse.png" },
  { name: "Leather wallet", description: "Genuine leather wallet", price: "$99.00", image: "/assets/image/cloth/bag.png" },
  { name: "Canon camera", description: "Black, 100x zoom", price: "$9.99", image: "/assets/image/cloth/pants.png" },
  { name: "Gaming headset", description: "Headset with microphone", price: "$8.99", image: "/assets/image/tech/headphone2.png" },
  { name: "Smartwatch", description: "Silver color modern watch", price: "$10.30", image: "/assets/image/cloth/bag.png" },
  { name: "Blue wallet for men", description: "Leather material", price: "$10.30", image: "/assets/image/interior/3.png" },
  { name: "Travel bag", description: "Jeans material bag", price: "$80.95", image: "/assets/image/tech/thermos.png" },
]

export default function RecommendedSection() {
  return (
    <section className="bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4">

        {/* TITLE */}
        <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-left">
          Recommended items
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

          {recommendedProducts.map((product, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col items-center hover:shadow-lg transition-shadow duration-200"
              style={{ minHeight: '360px' }}
            >
              {/* IMAGE */}
              <img
                src={product.image}
                alt={product.name}
                className="w-40 h-40 object-contain mb-4"
              />

              {/* PRICE */}
              <p className="font-bold text-lg text-gray-900 mb-1">
                {product.price}
              </p>

              {/* NAME */}
              <h3 className="text-md font-medium text-gray-800 mb-1 text-center">
                {product.name}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-sm text-gray-500 text-center line-clamp-2">
                {product.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}