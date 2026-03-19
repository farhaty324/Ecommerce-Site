export default function SavedForLater() {
  const products = [1,2,3,4]

  return (
    <div className="mt-10 bg-white border rounded-lg p-4">

      <h2 className="font-semibold mb-4">
        Saved for later
      </h2>

      <div className="grid grid-cols-4 gap-6">

        {products.map((_, i) => (
          <div key={i} className="border rounded-lg p-3">

            <img
              src="/assets/Image/tech/phone.png"
              className="w-full h-[140px] object-contain"
            />

            <p className="font-semibold mt-2">$99.50</p>

            <p className="text-sm text-gray-500">
              GoPro HERO6 4K Action Camera - Black
            </p>

            <button className="mt-3 text-blue-500 text-sm flex items-center gap-1">
              🛒 Move to cart
            </button>

          </div>
        ))}

      </div>

    </div>
  )
}