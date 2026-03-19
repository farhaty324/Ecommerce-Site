"use client"

import Image from "next/image"
import { useState } from "react"

export default function ProductGallery() {

  const images = [
    "/assets/Image/tech/phone3.png",
    "/assets/Image/tech/phone1.png",
    "/assets/Image/tech/phone.png",
    "/assets/Image/tech/headphones.png",
    "/assets/Image/tech/phone3.png",
  ]

  const [activeImage, setActiveImage] = useState(images[0])

  return (

    <div className="w-full">

      {/* MAIN IMAGE */}
      <div className="bg-white border border-[#E5E7EB] rounded-md p-6 flex items-center justify-center h-[380px]">

        <Image
          src={activeImage}
          alt="product image"
          width={300}
          height={300}
          className="object-contain"
        />

      </div>


      {/* THUMBNAILS */}
      <div className="flex items-center gap-3 mt-4">

        {images.map((img, index) => (

          <button
            key={index}
            onClick={() => setActiveImage(img)}
            className="w-[56px] h-[56px] bg-white border border-[#E5E7EB] rounded flex items-center justify-center hover:border-gray-400 transition"
          >

            <Image
              src={img}
              alt="thumb"
              width={40}
              height={40}
              className="object-contain"
            />

          </button>

        ))}

      </div>

    </div>

  )
}