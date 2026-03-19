import MainSection from "@/components/home/MainSection"
import DealsSection from "@/components/home/DealsSection"
import CategoryBlock from "@/components/home/CategoryBlock"
import InquirySection from "@/components/home/InquirySection"
import RecommendedSection from "@/components/home/RecommendedSection"
import ServicesSection from "@/components/home/ServicesSection"
import SuppliersSection from "@/components/home/SuppliersSection"
import Newsletter from "@/components/layout/Newsletter"


/* HOME PRODUCTS */

const homeProducts = [
  { name: "Soft chairs", price: "From USD 19", image: "/assets/Image/interior/1.png" },
  { name: "Sofa & chair", price: "From USD 19", image: "/assets/Image/interior/6.png" },
  { name: "Kitchen dishes", price: "From USD 19", image: "/assets/Image/interior/2.png" },
  { name: "Smart watches", price: "From USD 19", image: "/assets/Image/interior/3.png" },
  { name: "Kitchen mixer", price: "From USD 100", image: "/assets/Image/interior/9.png" },
  { name: "Blenders", price: "From USD 39", image: "/assets/Image/interior/8.png" },
  { name: "Home appliance", price: "From USD 19", image: "/assets/Image/interior/7.png" },
  { name: "Coffee maker", price: "From USD 10", image: "/assets/Image/interior/10.png" },
]


/* ELECTRONICS PRODUCTS */

const electronicProducts = [
  { name: "Smart watches", price: "From USD 19", image: "/assets/Image/tech/watch.png" },
  { name: "Cameras", price: "From USD 89", image: "/assets/Image/tech/camera.png" },
  { name: "Headphones", price: "From USD 10", image: "/assets/Image/tech/headphone2.png" },
  { name: "Smart watches", price: "From USD 90", image: "/assets/Image/tech/thermos.png" },
  { name: "Gaming set", price: "From USD 35", image: "/assets/Image/tech/headphones.png" },
  { name: "Laptops & PC", price: "From USD 340", image: "/assets/Image/tech/laptop.png" },
  { name: "Smartphones", price: "From USD 19", image: "/assets/Image/tech/phone1.png" },
  { name: "Electric kettle", price: "From USD 240", image: "/assets/Image/tech/phone3.png" },
]


export default function Home() {
  return (
    <main>

      <MainSection />

      <DealsSection />


      {/* HOME & OUTDOOR */}

      <CategoryBlock
        title="Home and outdoor"
        bannerImage="/assets/backgrounds/home.png"
        products={homeProducts}
      />


      {/* ELECTRONICS */}

      <CategoryBlock
        title="Consumer electronics and gadgets"
        bannerImage="/assets/backgrounds/consumer.png"
        products={electronicProducts}
      />


      <InquirySection />

      <RecommendedSection />

      <ServicesSection />

      <SuppliersSection />

      <Newsletter />

    </main>
  )
}