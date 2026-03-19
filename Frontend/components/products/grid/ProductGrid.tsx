import ProductCardGrid from "./productCardGrid"

const products = [
  {
    id: 1,
    title: "GoPro HERO6 4K Action Camera - Black",
    price: 99.5,
    oldPrice: 112.8,
    rating: 7.5,
    orders: 154,
    image: "/assets/Image/tech/phone3.png",
  },
  {
    id: 2,
    title: "GoPro HERO6 4K Action Camera - Black",
    price: 99.5,
    oldPrice: 112.8,
    rating: 7.5,
    orders: 154,
    image: "/assets/Image/tech/phone1.png",
  },
  {
    id: 3,
    title: "GoPro HERO6 4K Action Camera - Black",
    price: 99.5,
    oldPrice: 112.8,
    rating: 7.5,
    orders: 154,
    image: "/assets/Image/tech/headphones.png",
  },
  {
    id: 4,
    title: "GoPro HERO6 4K Action Camera - Black",
    price: 99.5,
    oldPrice: 112.8,
    rating: 7.5,
    orders: 154,
    image: "/assets/Image/tech/camera.png",
  },
  {
    id: 5,
    title: "GoPro HERO6 4K Action Camera - Black",
    price: 99.5,
    oldPrice: 112.8,
    rating: 7.5,
    orders: 154,
    image: "/assets/Image/tech/laptop.png",
  },
  {
    id: 6,
    title: "GoPro HERO6 4K Action Camera - Black",
    price: 99.5,
    oldPrice: 112.8,
    rating: 7.5,
    orders: 154,
    image: "/assets/Image/tech/watch.png",
  },
    {
    id: 7,
    title: "GoPro HERO6 4K Action Camera - Black",
    price: 99.5,
    oldPrice: 112.8,
    rating: 8.5,
    orders: 254,
    image: "/assets/Image/tech/thermos.png",
  },
{
    id: 8,
    title: "GoPro HERO6 4K Action Camera - Black",
    price: 92.5,
    oldPrice: 116.8,
    rating: 6.5,
    orders: 254,
    image: "/assets/Image/tech/phone.png",
  },
{
    id: 9,
    title: "GoPro HERO6 4K Action Camera - Black",
    price: 99.5,
    oldPrice: 112.8,
    rating: 7.5,
    orders: 154,
    image: "/assets/Image/tech/phone1.png",
  },
]

export default function ProductGrid() {

  return (

    <div className="grid grid-cols-3 gap-5 mt-4">

      {products.map((product) => (

        <ProductCardGrid
          key={product.id}
          id={product.id}
          title={product.title}
          price={product.price}
          oldPrice={product.oldPrice}
          rating={product.rating}
          orders={product.orders}
          image={product.image}
        />
      ))}
    </div>
  )
}