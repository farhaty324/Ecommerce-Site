"use client"
import { useState } from "react"
import QuantitySelector from "../ui/QuantitySelector"
import Button from "@/components/ui/Button"
export default function CartItem() {
  const [qty, setQty] = useState(1)
  return (
    <div className="flex justify-between border-b pb-4">

      {/* LEFT */}
      <div className="flex gap-4">
        <img
          src="/assets/Image/cloth/shirt.png"
          className="w-[80px] h-[80px] object-contain"
        />

        <div>
          <h3 className="font-medium text-sm">
            T-shirts with multiple colors, for men and lady
          </h3>

          <p className="text-xs text-gray-500 mt-1">
            Size: medium, Color: blue, Material: Plastic
          </p>

          <p className="text-xs text-gray-400 mt-1">
            Seller: Artel Market
          </p>

          <div className="flex gap-3 mt-2">
            <Button variant="ghost">Remove</Button>
            <Button variant="ghost">Save for later</Button>
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="text-right">
        <p className="font-semibold">$78.99</p>
        <div>
          <h2>Product Name</h2>
          <QuantitySelector
            value={qty}
            onChange={setQty}
          />
        </div>
      </div>

    </div>
  )
}