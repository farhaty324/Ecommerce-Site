import Button from "@/components/ui/Button"
export default function CouponBox() {
  return (
    <div className="bg-white border rounded-lg p-4">
      <p className="text-sm mb-2">Have a coupon?</p>

      <div className="flex">
        <input
          type="text"
          placeholder="Add coupon"
          className="flex-1 border rounded-l px-3 py-2 text-sm"
        />
        <Button variant="outline">
           Apply   
        </Button>
      </div>
    </div>
  )
}