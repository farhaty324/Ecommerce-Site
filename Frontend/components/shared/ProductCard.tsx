type ProductCardProps = {
  product: { name: string; price: string; image: string }
}

export default function ProductCard({ product }: ProductCardProps) {

  return (

    <div className="flex items-center justify-between p-4 border border-gray-200 hover:bg-gray-50 transition">

      {/* LEFT TEXT */}

      <div>

        <h3 className="text-sm font-medium text-gray-800">
          {product.name}
        </h3>

        <p className="text-xs text-gray-500">
          From
        </p>

        <p className="text-sm text-gray-700">
          USD {product.price}
        </p>

      </div>


      {/* RIGHT IMAGE */}

      <img
        src={product.image}
        alt={product.name}
        className="w-16 h-16 object-contain"
      />

    </div>

  )
}