import Image from "next/image"
import { MapPin, ShieldCheck, Globe, Heart } from "lucide-react"

export default function SupplierCard() {

  return (

    <div className="bg-white border border-[#E5E7EB] rounded-lg p-5 w-full">

      {/* SUPPLIER HEADER */}
      <div className="flex items-center gap-3 pb-4 border-b border-[#E5E7EB]">

        <div className="w-[48px] h-[48px] bg-[#E3F0FF] rounded flex items-center justify-center text-[18px] font-semibold text-blue-600">
          R
        </div>

        <div>

          <h3 className="text-[15px] font-semibold text-[#1C1C1C]">
            Guanjoi Trading LLC
          </h3>

          <p className="text-[13px] text-gray-500">
            Verified Supplier
          </p>

        </div>

      </div>


      {/* SUPPLIER DETAILS */}
      <div className="py-4 space-y-3 text-[14px]">

        <div className="flex items-center gap-2 text-gray-600">
          <MapPin size={16} />
          Germany, Berlin
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <ShieldCheck size={16} />
          Verified Seller
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <Globe size={16} />
          Worldwide shipping
        </div>

      </div>


      {/* ACTION BUTTONS */}
      <div className="space-y-2 pt-2">

        <button className="w-full bg-[#127FFF] hover:bg-blue-700 transition text-white py-[10px] rounded-md text-[14px] font-medium">
          Send inquiry
        </button>

        <button className="w-full border border-[#DEE2E7] hover:bg-gray-50 transition py-[10px] rounded-md text-[14px] font-medium text-[#0D6EFD]">
          Seller profile
        </button>

      </div>


      {/* SAVE */}
      <div className="flex items-center justify-center gap-2 pt-4 mt-4 border-t border-[#E5E7EB] text-[14px] text-[#0D6EFD] cursor-pointer">

        <Heart size={16} />

        Save for later

      </div>

    </div>

  )

}