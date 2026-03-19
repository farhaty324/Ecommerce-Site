type Deal = {
  name: string
  image: string
  discount: string
}

export default function DealCard({ name, image, discount }: Deal) {
  return (
    <div className="flex-shrink-0 w-[238px] h-[342px] bg-white border border-gray-200 rounded-[14px] shadow-sm p-[16px] flex flex-col items-center">
      
      {/* Product Image */}
      <img
        src={image}
        alt={name}
        className="w-[206px] h-[198px] object-contain"
      />

      {/* Product Name */}
      <p className="text-[16.5px] font-semibold text-black text-center mt-[14px]">
        {name}
      </p>

      {/* Discount Badge */}
      <span className="mt-[12px] px-[18px] py-[6px] w-[78px] h-[32px] bg-pink-500 text-white font-bold text-[14.5px] rounded-full flex items-center justify-center">
        {discount}
      </span>

    </div>
  )
}