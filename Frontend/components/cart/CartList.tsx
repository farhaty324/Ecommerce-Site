import CartItem from "./CartItem"

const dummyCart = [1, 2, 3]

export default function CartList() {
  return (
    <div className="bg-white border rounded-lg p-4 space-y-4">

      {dummyCart.map((_, i) => (
        <CartItem key={i} />
      ))}

      <div className="flex justify-between pt-4 border-t">
        <button className="px-4 py-2 border rounded-lg text-sm">
          ← Back to shop
        </button>

        <button className="px-4 py-2 border rounded-lg text-sm text-red-500">
          Remove all
        </button>
      </div>

    </div>
  )
}