import Link from "next/link"

export default function Breadcrumb() {

  return (

    <div className="text-sm text-gray-500 flex items-center gap-2">

      <Link href="/" className="hover:text-gray-700">
        Home
      </Link>

      <span className="text-gray-400">›</span>

      <Link href="#" className="hover:text-gray-700">
        Clothings
      </Link>

      <span className="text-gray-400">›</span>

      <Link href="#" className="hover:text-gray-700">
        Men's wear
      </Link>

      <span className="text-gray-400">›</span>

      <span className="text-gray-400">
        Summer clothing
      </span>

    </div>

  )

}