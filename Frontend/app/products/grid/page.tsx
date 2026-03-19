import Breadcrumb from "@/components/products/Breadcrumb"
import FilterSidebar from "@/components/products/FilterSidebar"
import ProductToolbar from "@/components/products/ProductToolbar"
import Pagination from "@/components/products/Pagination"
import ActiveFilters from "@/components/products/grid/ActiveFilters"
import ProductGrid from "@/components/products/grid/ProductGrid"
import Newsletter from "@/components/layout/Newsletter"

export default function GridPage() {
  return (

    <main className="bg-[#f7fafc] min-h-screen">

      <div className="max-w-[1200px] mx-auto px-4 py-6">

        <Breadcrumb />

        <div className="grid grid-cols-12 gap-6 mt-4">

          {/* LEFT FILTER */}
          <div className="col-span-3">
            <FilterSidebar />
          </div>

          {/* RIGHT SECTION */}
          <div className="col-span-9">

            <ProductToolbar />

            <ActiveFilters />

            <ProductGrid />

            <Pagination />

            <Newsletter />

          </div>

        </div>

      </div>

    </main>

  )
}