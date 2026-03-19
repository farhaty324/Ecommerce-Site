import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="border-b bg-gray-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">

        <ul className="flex gap-6 text-sm font-medium">

          <li className="cursor-pointer">All category</li>
          <li className="cursor-pointer">Hot offers</li>
          <li className="cursor-pointer">Gift boxes</li>
          <li className="cursor-pointer">Projects</li>
          <li className="cursor-pointer">Menu item</li>
          <li className="cursor-pointer">Help</li>

        </ul>

        <div className="flex gap-6 text-sm">

          <div>English, USD</div>
          <div>Ship to</div>

        </div>
        
        <Link href="/products/grid">
          Mobile accessory
        </Link>

      </div>
    </nav>
  )
}