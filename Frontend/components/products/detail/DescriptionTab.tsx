"use client"

import { useState } from "react"

export default function DescriptionTabs() {

  const [activeTab, setActiveTab] = useState("description")

  return (

    <div className="bg-white border border-[#E5E7EB] rounded-lg">

      {/* TABS */}
      <div className="flex border-b border-[#E5E7EB] text-[14px]">

        {["description","reviews","shipping","about"].map((tab) => (

          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 capitalize transition
            ${activeTab === tab
              ? "border-b-2 border-[#127FFF] text-[#127FFF] font-medium"
              : "text-gray-500 hover:text-black"}`}
          >
            {tab === "about" ? "About seller" : tab}
          </button>

        ))}

      </div>


      {/* TAB CONTENT */}
      <div className="p-6">

        {activeTab === "description" && (

          <div className="space-y-6">

            {/* DESCRIPTION TEXT */}
            <p className="text-gray-600 text-[14px] leading-relaxed max-w-[750px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do 
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut 
              enim ad minim veniam, quis nostrud exercitation ullamco laboris 
              nisi ut aliquip ex ea commodo consequat.
            </p>


            {/* PRODUCT DETAILS TABLE */}
            <div className="border border-[#E5E7EB] rounded-md overflow-hidden max-w-[600px]">

              <div className="grid grid-cols-2 text-[14px]">

                <div className="bg-gray-50 p-3 border-b border-r">
                  Model
                </div>
                <div className="p-3 border-b">
                  #8786867
                </div>

                <div className="bg-gray-50 p-3 border-b border-r">
                  Style
                </div>
                <div className="p-3 border-b">
                  Classic style
                </div>

                <div className="bg-gray-50 p-3 border-b border-r">
                  Certificate
                </div>
                <div className="p-3 border-b">
                  ISO-898921212
                </div>

                <div className="bg-gray-50 p-3 border-b border-r">
                  Size
                </div>
                <div className="p-3 border-b">
                  34mm x 450mm x 19mm
                </div>

                <div className="bg-gray-50 p-3 border-r">
                  Memory
                </div>
                <div className="p-3">
                  36GB RAM
                </div>

              </div>

            </div>


            {/* FEATURES LIST */}
            <ul className="space-y-2 text-[14px] text-gray-700">

              <li>✔ Some great feature name here</li>
              <li>✔ Lorem ipsum dolor sit amet</li>
              <li>✔ Duis aute irure dolor in reprehenderit</li>
              <li>✔ Some great feature name here</li>

            </ul>

          </div>

        )}

        {activeTab === "reviews" && (
          <p className="text-gray-500 text-sm">Customer reviews will appear here.</p>
        )}

        {activeTab === "shipping" && (
          <p className="text-gray-500 text-sm">Shipping information will appear here.</p>
        )}

        {activeTab === "about" && (
          <p className="text-gray-500 text-sm">Seller information will appear here.</p>
        )}

      </div>

    </div>

  )

}