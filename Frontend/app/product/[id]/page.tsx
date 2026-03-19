import Breadcrumb from "@/components/products/Breadcrumb"
import ProductDetail from "@/components/products/detail/ProductDetail"
import RelatedProducts from "@/components/products/detail/RelatedProducts"
import YouMayLike from "@/components/products/detail/YouMayLike"

type Props = {
  params: {
    id: string
  }
}

export default function ProductPage({ params }: Props) {

  const productId = params.id

  return (

    <div className="bg-[#F7FAFC] py-6">

      <div className="max-w-[1180px] mx-auto px-4 space-y-8">

        <Breadcrumb />

        {/* PRODUCT DETAIL SECTION */}
        <ProductDetail productId={productId} />

        {/* RELATED PRODUCTS */}
        <RelatedProducts />

        {/* YOU MAY LIKE */}
        <YouMayLike />

      </div>

    </div>

  )

}