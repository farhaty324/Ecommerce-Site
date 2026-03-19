import ProductGallery from "./ProductGallery"
import ProductInfo from "./ProductInfo"
import SupplierCard from "./SupplierCard"
import DescriptionTabs from "./DescriptionTab"

type Props = {
  productId: string
}

export default function ProductDetail( {productId}: Props) {

  return (

    <div className="bg-[#F7FAFC] py-6">

      <div className="max-w-[1180px] mx-auto px-4">

        {/* PRODUCT SECTION */}

        <div className="bg-white border border-[#E5E7EB] rounded-lg p-6">

          <div className="grid grid-cols-12 gap-8">

            {/* PRODUCT IMAGES */}
            <div className="col-span-5">
              <ProductGallery />
            </div>


            {/* PRODUCT INFO */}
            <div className="col-span-4">
              <ProductInfo />
            </div>


            {/* SUPPLIER CARD */}
            <div className="col-span-3">
              <SupplierCard />
            </div>

          </div>

        </div>


        {/* DESCRIPTION SECTION */}

        <div className="mt-8 grid grid-cols-12 gap-6">

          {/* DESCRIPTION */}
          <div className="col-span-9">
            <DescriptionTabs />
          </div>


          {/* SIDEBAR PRODUCTS */}
          <div className="col-span-3">

            <div className="bg-white border rounded-lg p-4">

              <h3 className="font-semibold mb-4 text-[16px]">
                You may like
              </h3>

              <div className="space-y-4">

                <div className="flex gap-3">
                  <img
                    src="/assets/Image/tech/headphones.png"
                    className="w-[60px] h-[60px] object-contain"
                  />
                  <div>
                    <p className="text-sm">Men Blazers Sets</p>
                    <p className="text-gray-500 text-xs">$7.00 - $99.50</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <img
                    src="/assets/Image/tech/phone.png"
                    className="w-[60px] h-[60px] object-contain"
                  />
                  <div>
                    <p className="text-sm">Smart Watch</p>
                    <p className="text-gray-500 text-xs">$9.00</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <img
                    src="/assets/Image/tech/phone3.png"
                    className="w-[60px] h-[60px] object-contain"
                  />
                  <div>
                    <p className="text-sm">Wireless Earbuds</p>
                    <p className="text-gray-500 text-xs">$15.00</p>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  )

}