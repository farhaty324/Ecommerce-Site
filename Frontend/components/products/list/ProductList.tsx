import ProductCardList from "./ProductCardList"

const products = [

  {
    title: "Canon Camera EOS 2000, Black 10x zoom",
    price: "$998.00",
    image: "/assets/products/phone.png"
  },

  {
    title: "GoPro HERO6 4K Action Camera - Black",
    price: "$998.00",
    image: "/assets/products/camera.png"
  },

  {
    title: "GoPro HERO6 4K Action Camera - Black",
    price: "$998.00",
    image: "/assets/products/tablet.png"
  },

  {
    title: "GoPro HERO6 4K Action Camera - Black",
    price: "$998.00",
    image: "/assets/products/laptop.png"
  },

  {
    title: "Apple Smart Watch Series",
    price: "$998.00",
    image: "/assets/products/watch.png"
  },

]

export default function ProductList() {

  return (

    <div className="flex flex-col gap-4">

      {products.map((product, index) => (

        <ProductCardList
          key={index}
          title={product.title}
          price={product.price}
          image={product.image}
        />

      ))}

    </div>

  )

}