import CartList from "@/components/cart/CartList"
import CouponBox from "@/components/cart/CouponBox"
import CartSummary from "@/components/cart/CartSummary"
import SavedForLater from "@/components/cart/SavedForLater"
import FeaturesRow from "@/components/cart/FeaturesRow"

export default function CartPage() {
  return (
    <div className="bg-[#F7FAFC] py-8">
      <div className="max-w-[1180px] mx-auto px-4">

        <h1 className="text-[24px] font-semibold mb-6">
          My cart (3)
        </h1>

        <div className="grid grid-cols-12 gap-6">

          {/* LEFT */}
          <div className="col-span-8">
            <CartList />
          </div>

          {/* RIGHT */}
          <div className="col-span-4 space-y-4">
            <CouponBox />
            <CartSummary />
          </div>

        </div>

        <FeaturesRow />

        <SavedForLater />

      </div>
    </div>
  )
}