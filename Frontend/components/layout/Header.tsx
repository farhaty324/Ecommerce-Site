"use client"

import { FaUser, FaHeart, FaShoppingCart, FaEnvelope } from "react-icons/fa"
import { useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"

export default function Header() {

  const router = useRouter()
  const [query, setQuery] = useState("")

  const handleSearch = () => {
    router.push(`/products?search=${query}`)
  }

  return (
    <header className="border-b bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4">

        {/* Logo */}
        <div className="text-xl font-bold text-blue-600">
          Brand
        </div>

        {/* Search */}
        <div className="flex w-[500px] border rounded overflow-hidden">
          <input
            type="text"
            placeholder="Search"
            className="flex-1 px-3 py-2 outline-none"
            value={query}
            onChange={(e)=>setQuery(e.target.value)}
          />

          <select className="border-l px-2">
            <option>All category</option>
          </select>

          <button
            className="bg-blue-500 text-white px-4"
            onClick={handleSearch}
          >
            Search
          </button>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6 text-gray-600">

          <div className="flex flex-col items-center text-sm">
            <FaUser />
            Profile
          </div>

          <div className="flex flex-col items-center text-sm">
            <FaEnvelope />
            Message
          </div>

          <div className="flex flex-col items-center text-sm">
            <FaHeart />
            Orders
          </div>

          <div className="flex flex-col items-center text-sm">
            <FaShoppingCart />
            My cart
          </div>

          <Link href="/products/grid" className="hover:text-blue-600">
            Mobile accessory
          </Link>

          <Link href="/products" className="hover:text-blue-600">
            Electronics
          </Link>

          <Link href="/products" className="hover:text-blue-600">
            Samsung
          </Link>

        </div>

      </div>
    </header>
  )
}