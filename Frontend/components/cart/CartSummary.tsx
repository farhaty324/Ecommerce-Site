import Link from "next/link"
import Button from "@/components/ui/Button"
export default function CartSummary() {
  return (
    <div className="bg-white border rounded-lg p-4 space-y-3">

      <Link href="/checkout">
        <button>Proceed to Checkout</button>
      </Link>


      <div className="flex justify-between text-sm">
        <span>Subtotal:</span>
        <span>$1403.97</span>
      </div>

      <div className="flex justify-between text-sm text-red-500">
        <span>Discount:</span>
        <span>- $60.00</span>
      </div>

      <div className="flex justify-between text-sm text-green-500">
        <span>Tax:</span>
        <span>+ $14.00</span>
      </div>

      <hr />

      <div className="flex justify-between font-semibold">
        <span>Total:</span>
        <span>$1357.97</span>
      </div>

      <Button className="w-full">
        Proceed to Checkout
      </Button>

    </div>
  )
}