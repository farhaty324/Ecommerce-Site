import Container from "../shared/Container"
import ProductCard from "../shared/ProductCard"
import Link from "next/link"

type Product = {
  name: string
  price: string
  image: string
}

type Props = {
  title: string
  bannerImage: string
  products: Product[]
}

export default function CategoryBlock({ title, bannerImage, products }: Props) {

  return (

    <section className="mt-6">

      <Container>

        <div className="grid grid-cols-12 border border-gray-200 rounded-lg overflow-hidden">

          {/* LEFT BANNER */}

          <div
            className="col-span-3 relative p-6 flex flex-col justify-between bg-cover bg-center"
            style={{ backgroundImage: `url(${bannerImage})` }}
          >

            <div>

              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                {title}
              </h2>

              <Link href="/products">
                <button className="bg-white text-sm px-4 py-2 rounded-md shadow">
                  Source now
                </button>
              </Link>

            </div>

          </div>


          {/* RIGHT PRODUCTS */}

          <div className="col-span-9 grid grid-cols-4">

            {products.map((product, i) => (

              <ProductCard key={i} product={product} />

            ))}

          </div>

        </div>

      </Container>

    </section>

  )
}