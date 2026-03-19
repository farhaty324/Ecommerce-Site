import { User } from "lucide-react"

export default function HeroRightPanel() {

  return (

    <div className="h-full flex flex-col justify-between py-2">

      {/* Greeting Card */}

      <div className="bg-[#E8F2FF] p-5 rounded-lg w-[85%] mx-auto">

        <div className="flex items-center gap-3 mb-4">

          <div className="w-11 h-11 bg-gray-300 rounded-full flex items-center justify-center">

            <User size={18} className="text-white"/>

          </div>

          <p className="text-sm font-medium text-gray-700 leading-tight">
            Hi, user let's get started
          </p>

        </div>

        <button className="w-full bg-[#0D6EFD] text-white py-2.5 rounded-md text-sm font-medium mb-2">
          Join now
        </button>

        <button className="w-full border border-[#0D6EFD] text-[#0D6EFD] py-2.5 rounded-md text-sm font-medium">
          Log in
        </button>

      </div>


      {/* Orange Promo */}

      <div className="bg-[#FF9017] text-white p-5 rounded-lg text-sm w-[85%] mx-auto leading-snug">

        Get US $10 off <br />
        with a new supplier

      </div>


      {/* Teal Promo */}

      <div className="bg-[#55BDC3] text-white p-5 rounded-lg text-sm w-[85%] mx-auto leading-snug">

        Send quotes with <br />
        supplier preferences

      </div>

    </div>

  )
}