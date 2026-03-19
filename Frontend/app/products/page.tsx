import Breadcrumb from "@/components/products/Breadcrumb"
import FilterSidebar from "@/components/products/FilterSidebar"
import ProductToolbar from "@/components/products/ProductToolbar"
import ProductList from "@/components/products/list/ProductList"
import Pagination from "@/components/products/Pagination"
import Link from "next/link"

type Props = {
  searchParams?: {
    search?: string
  }
}

export default function ProductsPage({ searchParams }: Props) {

  const search = searchParams?.search

  return (

    <main className="bg-[#f7fafc] min-h-screen">

      <div className="max-w-[1200px] mx-auto px-4 py-6">

        <Breadcrumb />

        {/* Search Result Info */}

        {search && (
          <div className="mb-4 text-sm text-gray-600">
            Search results for: <span className="font-semibold">{search}</span>
          </div>
        )}

        <div className="grid grid-cols-12 gap-6 mt-4">

          {/* LEFT FILTER SIDEBAR */}

          <div className="col-span-3">

            <FilterSidebar />

          </div>

          {/* RIGHT PRODUCT SECTION */}

          <div className="col-span-9">

            <ProductToolbar />

            <Link href="/products/grid">

              <button className="bg-blue-600 text-white px-4 py-2 rounded">

                View Products Grid

              </button>

            </Link>

            <ProductList />

            <Pagination />

          </div>

        </div>

      </div>

    </main>

  )
}